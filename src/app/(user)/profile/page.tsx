"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  Camera,
  Pencil,
  Star,
  Trophy,
  Wallet,
  Sparkles,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  useProfile,
  useUpdateProfile,
} from "@/hooks/user/useProfile";

import { Skeleton } from "@/components/ui/skeleton";

import { useState } from "react";

import EditProfileDialog from "@/components/profile/EditProfileDialog";

export default function ProfilePage() {
  const { data, isLoading } = useProfile();

  const mutation = useUpdateProfile();

  const [open, setOpen] = useState(false);

  const { handleSubmit } = useForm();

  const onSubmit = (formData: any) => {
    const data = new FormData();

    data.append("name", formData.name);

    data.append("bio", formData.bio);

    mutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          {/* HERO */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end">
              <Skeleton className="h-40 w-40 rounded-full bg-gray-200" />

              <div className="flex flex-1 flex-col gap-4">
                <Skeleton className="h-10 w-64 rounded-xl bg-gray-200" />

                <Skeleton className="h-5 w-full rounded-xl bg-gray-200" />

                <Skeleton className="h-5 w-3/4 rounded-xl bg-gray-200" />

                <div className="flex gap-3">
                  <Skeleton className="h-10 w-32 rounded-full bg-gray-200" />

                  <Skeleton className="h-10 w-40 rounded-full bg-gray-200" />
                </div>
              </div>
            </div>
          </div>

          {/* STATS */}

          <div className="flex flex-wrap gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Skeleton
                key={item}
                className="h-36 min-w-62.5 flex-1 rounded-3xl bg-gray-200"
              />
            ))}
          </div>

          {/* CONTENT */}

          <div className="flex flex-col gap-8 md:flex-row">
            <Skeleton className="h-125 flex-1 rounded-3xl bg-gray-200" />

            <Skeleton className="h-125 flex-1 rounded-3xl bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  const user = data?.user;

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-muted/30 to-background px-4 py-10 md:px-8 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        {/* HERO */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="overflow-hidden rounded-3xl border-0 bg-white/60 shadow-2xl backdrop-blur-xl dark:bg-zinc-900/60">
            <div className="relative h-52 bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500">
              <div className="absolute inset-0 bg-black/10" />
            </div>

            <CardContent className="relative -mt-20 flex flex-col gap-6 p-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end">
                <div className="relative w-fit">
                  <Avatar className="h-36 w-36 border-4 border-background shadow-2xl">
                    <AvatarImage src={user?.image} />

                    <AvatarFallback>
                      {user?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <button className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:scale-105">
                    <Camera size={18} />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-bold tracking-tight">
                      {user?.name}
                    </h1>

                    <Badge className="rounded-full bg-indigo-600 px-4 py-1 text-sm hover:bg-indigo-600">
                      {user?.role}
                    </Badge>
                  </div>

                  <p className="max-w-2xl leading-relaxed text-muted-foreground">
                    {user?.bio || "No bio added yet."}
                  </p>
                </div>
              </div>

              <Button
                onClick={() => setOpen(true)}
                className="rounded-2xl bg-[#4338CA] px-6 py-6 text-base shadow-lg"
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* STATS */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-5"
        >
          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-indigo-100 p-4 dark:bg-indigo-500/20">
                <Wallet className="h-7 w-7 text-indigo-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Skill Tokens
                </p>

                <h2 className="text-3xl font-bold">
                  {user?.skillTokens}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-yellow-100 p-4 dark:bg-yellow-500/20">
                <Star className="h-7 w-7 text-yellow-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Reputation
                </p>

                <h2 className="text-3xl font-bold">
                  {user?.reputation}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-violet-100 p-4 dark:bg-violet-500/20">
                <Trophy className="h-7 w-7 text-violet-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Badges
                </p>

                <h2 className="text-3xl font-bold">
                  {user?.badges?.length || 0}
                </h2>
              </div>
            </CardContent>
          </Card>

          <Card className="min-w-62.5 flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-2xl bg-pink-100 p-4 dark:bg-pink-500/20">
                <Sparkles className="h-7 w-7 text-pink-600" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Profile Status
                </p>

                <h2 className="text-xl font-bold">
                  {user?.profileCompleted
                    ? "Completed"
                    : "Incomplete"}
                </h2>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col gap-8 md:flex-row"
        >
          {/* BADGES */}

          <Card className="flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="space-y-5 p-8">
              <div>
                <h2 className="text-2xl font-bold text-[#4338CA]">
                  Achievements
                </h2>

                <p className="mt-1 text-muted-foreground">
                  Your earned badges and accomplishments.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {user?.badges?.length > 0 ? (
                  user.badges.map(
                    (
                      badge: string,
                      index: number
                    ) => (
                      <Badge
                        key={index}
                        className="rounded-full px-4 py-2 text-sm"
                        variant="secondary"
                      >
                        {badge}
                      </Badge>
                    )
                  )
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No badges earned yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* SKILLS */}

          <Card className="flex-1 rounded-3xl border-0 bg-white/60 shadow-xl backdrop-blur dark:bg-zinc-900/60">
            <CardContent className="space-y-5 p-8">
              <div>
                <h2 className="text-2xl font-bold text-[#4338CA]">
                  Skills Offered
                </h2>

                <p className="mt-1 text-muted-foreground">
                  Skills you can teach others.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {user?.skillsOffered?.length > 0 ? (
                  user.skillsOffered.map(
                    (
                      skill: any,
                      index: number
                    ) => (
                      <Badge
                        key={
                          skill.skill?._id ||
                          index
                        }
                        className="rounded-full bg-[#4338CA] px-4 py-2 text-sm"
                      >
                        {skill.skill?.name}
                      </Badge>
                    )
                  )
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No skills added yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <EditProfileDialog
        open={open}
        onOpenChange={setOpen}
        user={user}
        mutation={mutation}
        onSubmit={onSubmit}
      />
    </div>
  );
}