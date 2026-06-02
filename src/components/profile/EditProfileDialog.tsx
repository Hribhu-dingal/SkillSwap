"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "../ui/spinner";

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: any;
  mutation: any;
  onSubmit: (data: any) => void;
}

export default function EditProfileDialog({
  open,
  onOpenChange,
  user,
  mutation,
  onSubmit,
}: EditProfileDialogProps) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",

      bio: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user?.name || "",

        bio: user?.bio || "",
      });
    }
  }, [user, reset, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl border-0 bg-white p-0 shadow-2xl dark:bg-zinc-900 sm:max-w-2xl">
        <div className="rounded-3xl bg-white/60 backdrop-blur dark:bg-zinc-900/60">
          <DialogHeader className="border-b px-8 py-6">
            <DialogTitle className="text-2xl font-bold text-[#4338CA]">
              Edit Profile
            </DialogTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Update your public profile information.
            </p>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 p-8"
          >
            {/* NAME */}

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Full Name
              </label>

              <Input
                placeholder="Enter your name"
                className="h-12 rounded-2xl"
                {...register("name")}
              />
            </div>

            {/* BIO */}

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Bio
              </label>

              <Textarea
                placeholder="Tell people about yourself"
                className="min-h-35 resize-none rounded-2xl"
                {...register("bio")}
              />
            </div>

            {/* BUTTON */}

            <Button
              type="submit"
              className="h-12 rounded-2xl px-8 text-base bg-[#4338CA]"
              disabled={mutation?.isPending}
            >
              {mutation?.isPending
                ? <Spinner/>
                : "Save Changes"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}