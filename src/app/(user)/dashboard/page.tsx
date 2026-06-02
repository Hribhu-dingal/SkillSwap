"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MessageSquare,
  Plus,
  Sparkles,
  Users,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useProfile } from "@/hooks/user/useProfile";
import BookingDialog from "@/components/booking/bookingDialog";
import { useAuthStore } from "@/store/useAuthStore";
import { useUsersDashboard } from "@/hooks/admin/useUser";
import { useMyBookings } from "@/hooks/user/useBooking";
import { useMyTrustScore, useUserReviews } from "@/hooks/user/userreview";
import ReviewDialog from "@/components/review/ReviewDialog";
import ChatDialog from "@/components/chat/ChatDialog";
import VideoRoom from "@/components/video/VideoRoom";
import { useAgoraToken } from "@/hooks/user/useVideo";

export default function DashboardPage() {
  const [openBooking, setOpenBooking] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [openReview, setOpenReview] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [openChat, setOpenChat] = useState(false);
  const [selectedChatUser, setSelectedChatUser] = useState<any>(null);

  const { data } = useProfile();
  const { data: usersData } = useUsersDashboard();
  const { user: currentUser } = useAuthStore();
  const { data: bookingsData } = useMyBookings();
  const { data: reviewsData } = useUserReviews(currentUser?._id || "");
  const { data: trustData } = useMyTrustScore();

  const [openVideo, setOpenVideo] = useState(false);
  const [videoBooking, setVideoBooking] = useState<any>(null);
  const [agoraToken, setAgoraToken] = useState("");
  const { mutateAsync: generateToken } = useAgoraToken();

  const bookings = bookingsData?.bookings || [];
  const user = data?.user;
  const teachers = usersData?.users || [];

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
        >
          <Card className="overflow-hidden rounded-3xl border-0 bg-linear-to-r from-[#4338CA] to-indigo-500 text-white shadow-2xl">
            <CardContent className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-5">
                <Avatar className="h-20 w-20 border-4 border-white/20">
                  <AvatarImage src={user?.image} />

                  <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>

                <div>
                  <h1 className="text-4xl font-bold">
                    Welcome back, {user?.name}
                  </h1>

                  <p className="mt-2 text-white/80">
                    Ready to continue your skill journey today?
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* STATS */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
          }}
          className="flex flex-wrap gap-6"
        >
          {/* TOKENS */}

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 shadow-xl">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-indigo-100 p-4">
                <Sparkles className="h-7 w-7 text-indigo-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Skill Tokens</p>

                <h2 className="text-3xl font-bold">{user?.skillTokens || 0}</h2>
              </div>
            </CardContent>
          </Card>

          {/* CONNECTIONS */}

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 shadow-xl">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-pink-100 p-4">
                <Users className="h-7 w-7 text-pink-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Connections</p>

                <h2 className="text-3xl font-bold">24</h2>
              </div>
            </CardContent>
          </Card>

          {/* SESSIONS */}

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 shadow-xl">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-yellow-100 p-4">
                <CalendarDays className="h-7 w-7 text-yellow-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Sessions</p>

                <h2 className="text-3xl font-bold">{bookings.length}</h2>
              </div>
            </CardContent>
          </Card>

          {/* TRUST SCORE */}

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 shadow-xl">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-blue-100 p-4">
                <ShieldCheck className="h-7 w-7 text-blue-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Trust Score</p>

                <h2 className="text-3xl font-bold">
                  {trustData?.trust?.score || 0}
                </h2>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* MAIN */}

        <div className="flex flex-col gap-8 xl:flex-row">
          {/* LEFT */}

          <div className="flex flex-1 flex-col gap-8">
            {/* UPCOMING SESSIONS */}

            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Upcoming Sessions</h2>

                  <p className="text-muted-foreground">
                    Your scheduled learning sessions
                  </p>
                </div>

                <div className="space-y-4">
                  {bookings.length === 0 ? (
                    <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed">
                      <p className="text-muted-foreground">
                        No upcoming sessions
                      </p>
                    </div>
                  ) : (
                    bookings.map((booking: any) => (
                      <div
                        key={booking._id}
                        className="flex flex-col gap-4 rounded-2xl border p-5 md:flex-row md:items-center md:justify-between"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="h-14 w-14">
                            <AvatarImage
                              src={
                                booking.teacher?.image || booking.student?.image
                              }
                            />

                            <AvatarFallback>
                              {booking.teacher?.name?.charAt(0)}
                            </AvatarFallback>
                          </Avatar>

                          <div>
                            <h3 className="text-lg font-semibold">
                              {booking.title}
                            </h3>

                            <p className="mt-2 text-sm text-muted-foreground">
                              Skill: {booking.skill?.name}
                            </p>

                            <p className="text-sm text-muted-foreground">
                              With {booking.teacher?.name}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-start gap-2 text-sm text-muted-foreground md:items-end ">
                          <div className="flex items-center gap-2 ">
                            <CalendarDays className="h-4 w-4" />

                            {new Date(booking.startTime).toLocaleDateString()}
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock3 className="h-4 w-4" />

                            {new Date(booking.startTime).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </div>

                          <span
                            className={`
                              rounded-full px-3 py-1 text-xs font-semibold
                              ${
                                booking.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : booking.status === "accepted"
                                    ? "bg-green-100 text-green-700"
                                    : booking.status === "completed"
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-red-100 text-red-700"
                              }
                            `}
                          >
                            {booking.status}
                          </span>

                          <div className="mt-2 flex gap-2">
                            <Button
                              size="sm"
                              className="rounded-xl bg-green-600"
                              onClick={async () => {
                                if (!currentUser?._id) return;

                                setVideoBooking(booking);

                                try {
                                  const res = await generateToken({
                                    channelName: booking._id,
                                    uid: currentUser._id,
                                  });

                                  setAgoraToken(res.token);
                                  setOpenVideo(true);
                                } catch (error) {
                                  console.error("Agora token error:", error);
                                }
                              }}
                            >
                              Join Video
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              className="rounded-xl"
                              onClick={() => {
                                setSelectedChatUser(booking.teacher);
                                setOpenChat(true);
                              }}
                            >
                              <MessageSquare className="mr-1 h-4 w-4" />
                              Message
                            </Button>

                            <Button
                              size="sm"
                              className="rounded-xl bg-[#4338CA]"
                              onClick={() => {
                                setSelectedBooking(booking);
                                setOpenReview(true);
                              }}
                            >
                              Leave Review
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* REVIEWS */}

            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Recent Reviews</h2>

                  <p className="text-muted-foreground">
                    Feedback from learners
                  </p>
                </div>

                <div className="space-y-4">
                  {reviewsData?.reviews?.length > 0 ? (
                    reviewsData.reviews.map((review: any) => (
                      <div key={review._id} className="rounded-2xl border p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={review.reviewer?.image} />

                              <AvatarFallback>
                                {review.reviewer?.name?.charAt(0)}
                              </AvatarFallback>
                            </Avatar>

                            <div>
                              <h3 className="font-semibold">
                                {review.reviewer?.name}
                              </h3>

                              <p className="text-sm text-muted-foreground">
                                {review.skill?.name}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 text-yellow-500">
                            <Star className="h-4 w-4 fill-yellow-500" />

                            <span className="font-semibold">
                              {review.rating}
                            </span>
                          </div>
                        </div>

                        <p className="mt-4 text-sm text-muted-foreground">
                          {review.feedback}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="flex h-32 items-center justify-center rounded-2xl border border-dashed">
                      <p className="text-muted-foreground">No reviews yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT */}

          <div className="flex w-full flex-col gap-8 xl:max-w-95">
            {/* QUICK ACTIONS */}

            <Card className="rounded-3xl border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Quick Actions</h2>

                  <p className="text-muted-foreground">
                    Common actions shortcut
                  </p>
                </div>

                <div className="space-y-4">
                  <Link href={"/skills"}>
                    <Button className="mb-4 h-12 w-full justify-between rounded-2xl bg-[#4338CA]">
                      Browse Skills
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </Link>

                  {/* SELECT TEACHER */}

                  <Select
                    onValueChange={(value) => {
                      const teacher = teachers.find(
                        (teacher: any) => teacher._id === value,
                      );

                      setSelectedTeacher(teacher);
                    }}
                  >
                    <SelectTrigger className="h-96 w-full rounded-md">
                      <SelectValue placeholder="Select Teacher" />
                    </SelectTrigger>

                    <SelectContent>
                      {teachers
                        ?.filter(
                          (teacher: any) =>
                            teacher.role === "user" &&
                            teacher._id !== currentUser?._id,
                        )
                        .map((teacher: any) => (
                          <SelectItem key={teacher._id} value={teacher._id}>
                            {teacher.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    className="h-12 w-full justify-between rounded-2xl"
                    onClick={() => setOpenBooking(true)}
                    disabled={!selectedTeacher}
                  >
                    Create Session
                    <Plus className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    className="h-12 w-full justify-between rounded-2xl"
                  >
                    Messages
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* BOOKING DIALOG */}

      {selectedTeacher && (
        <BookingDialog
          open={openBooking}
          onOpenChange={setOpenBooking}
          teacher={selectedTeacher}
        />
      )}

      {/* REVIEW DIALOG */}
      {selectedBooking && (
        <ReviewDialog
          open={openReview}
          onOpenChange={setOpenReview}
          booking={selectedBooking}
        />
      )}

      {/* CHAT DIALOG */}
      {selectedChatUser && (
        <ChatDialog
          open={openChat}
          onOpenChange={setOpenChat}
          receiver={selectedChatUser}
        />
      )}

      {/* VIDEO SESSION */}
      {openVideo && videoBooking && agoraToken && (
        <div className="fixed inset-0 z-50 bg-black">
          <VideoRoom
            channelName={videoBooking._id}
            token={agoraToken}
            uid={currentUser?._id as string}
          />

          <button
            className="absolute right-5 top-5 rounded bg-red-600 px-4 py-2 text-white"
            onClick={() => setOpenVideo(false)}
          >
            End Call
          </button>
        </div>
      )}
    </div>
  );
}
