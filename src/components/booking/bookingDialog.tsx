"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CalendarDays, Clock3, Sparkles, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useCreateBooking } from "@/hooks/user/useBooking";

interface Skill {
  _id: string;
  name?: string;
  skill?: {
    _id: string;
    name: string;
  };
}

interface Teacher {
  _id: string;
  name: string;
  image?: string;
  reputation?: number;
  skillsOffered: Skill[];
}

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teacher: Teacher;
}

type BookingFormValues = {
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  duration: string;
};

export default function BookingDialog({
  open,
  onOpenChange,
  teacher,
}: BookingDialogProps) {
  const bookingMutation = useCreateBooking();

  const [selectedSkill, setSelectedSkill] = useState("");
  const { register, handleSubmit, reset } = useForm<BookingFormValues>();

  const onSubmit = (data: BookingFormValues) => {
    if (!selectedSkill) return;

    const payload = {
      teacher: teacher._id,
      skill: selectedSkill,
      title: data.title,
      description: data.description,
      startTime: data.startTime,
      endTime: data.endTime,
      duration: Number(data.duration),
    };

    bookingMutation.mutate(payload, {
      onSuccess: () => {
        reset();

        setSelectedSkill("");

        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-0 bg-white/90 shadow-2xl backdrop-blur-xl sm:max-w-2xl">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-3xl font-bold text-[#4338CA]">
            Book Learning Session
          </DialogTitle>

          <DialogDescription>
            Schedule a personalized learning session with your selected teacher.
          </DialogDescription>
        </DialogHeader>

        {/* TEACHER CARD */}

        <div className="rounded-3xl border bg-muted/30 p-5">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-18 w-18 border-4 border-white shadow-lg">
                <AvatarImage src={teacher.image} />

                <AvatarFallback>{teacher.name?.charAt(0)}</AvatarFallback>
              </Avatar>

              <div>
                <h2 className="text-xl font-bold">{teacher.name}</h2>

                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

                  <span>Reputation: {teacher.reputation || 0}</span>
                </div>
              </div>
            </div>

            <Badge className="rounded-full bg-[#4338CA] px-4 py-2 text-sm">
              Teacher
            </Badge>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* SKILL */}

          <div className="space-y-2">
            <Label>Select Skill</Label>

            <Select value={selectedSkill} onValueChange={setSelectedSkill}>
              <SelectTrigger className="h-12 rounded-2xl">
                <SelectValue placeholder="Choose a skill" />
              </SelectTrigger>

              <SelectContent>
                {teacher.skillsOffered?.map((skill: any, index: number) => (
                  <SelectItem
                    key={`${skill.skill?._id}-${index}`}
                    value={skill.skill?._id}
                  >
                    {skill.skill?.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* TITLE */}

          <div className="space-y-2">
            <Label>Session Title</Label>

            <Input
              placeholder="React Advanced Mentorship"
              className="h-12 rounded-2xl"
              {...register("title", {
                required: true,
              })}
            />
          </div>

          {/* DESCRIPTION */}

          <div className="space-y-2">
            <Label>Description</Label>

            <Textarea
              placeholder="Describe what you want to learn..."
              className="min-h-32 resize-none rounded-2xl"
              {...register("description", {
                required: true,
              })}
            />
          </div>

          {/* DATE */}

          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex-1 space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Start Time
              </Label>

              <Input
                type="datetime-local"
                className="h-12 rounded-2xl"
                {...register("startTime", {
                  required: true,
                })}
              />
            </div>

            <div className="flex-1 space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                End Time
              </Label>

              <Input
                type="datetime-local"
                className="h-12 rounded-2xl"
                {...register("endTime", {
                  required: true,
                })}
              />
            </div>
          </div>

          {/* DURATION */}

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Clock3 className="h-4 w-4" />
              Duration (minutes)
            </Label>

            <Input
              type="number"
              placeholder="60"
              className="h-12 rounded-2xl"
              {...register("duration", {
                required: true,
              })}
            />
          </div>

          {/* FOOTER */}

          <div className="flex flex-col gap-4 rounded-3xl bg-muted/40 p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#4338CA]/10 p-3">
                <Sparkles className="h-5 w-5 text-[#4338CA]" />
              </div>

              <div>
                <p className="font-semibold">Session Cost</p>

                <p className="text-sm text-muted-foreground">
                  10 Skill Tokens will be deducted
                </p>
              </div>
            </div>

            <Button
              type="submit"
              disabled={bookingMutation.isPending}
              className="h-12 rounded-2xl bg-[#4338CA] px-8 text-base font-semibold"
            >
              {bookingMutation.isPending
                ? "Booking Session..."
                : "Book Session"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
