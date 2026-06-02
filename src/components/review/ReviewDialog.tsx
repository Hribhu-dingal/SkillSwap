"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useCreateReview } from "@/hooks/user/userreview";
import { Spinner } from "../ui/spinner";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: {
    _id: string
  };
}

export default function ReviewDialog({
  open,
  onOpenChange,
  booking,
}: Props) {
  const mutation = useCreateReview();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = () => {
    mutation.mutate(
      {
        bookingId: booking._id,
        rating,
        feedback,
        tags: tags.split(","),
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  // console.log("BookingID in review",booking);
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Review</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Rating</label>

            <Input
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Feedback</label>

            <Textarea
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Tags</label>

            <Input
              placeholder="Helpful, Friendly, Expert"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>

          <Button
            className="w-full bg-[#4338CA]"
            onClick={handleSubmit}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? <Spinner/> : "Submit Review"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
