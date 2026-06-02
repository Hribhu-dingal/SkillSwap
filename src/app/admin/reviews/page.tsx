"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Flag, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDeleteReview,
  useFlaggedReviews,
  useReviews,
} from "@/hooks/admin/review";

export default function ReviewsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const { data, isLoading } = useReviews(page, limit);
  const { data: flaggedReviews } = useFlaggedReviews();
  const deleteMutation = useDeleteReview();

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-full bg-white p-6 shadow-sm">
          <Skeleton className="h-8 w-40 rounded-xl bg-gray-200" />
          <Skeleton className="mt-4 h-4 w-full rounded-xl bg-gray-200" />
          <Skeleton className="mt-2 h-4 w-full rounded-xl bg-gray-200" />
          <Skeleton className="mt-2 h-4 w-full rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* HEADER */}

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#4338CA]">Reviews</h1>

            <p className="text-muted-foreground">Manage user reviews</p>
          </div>
        </div>

        {/* FLAGGED */}

        <Card className="rounded-xl border bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="mb-5 flex items-center gap-2">
              <Flag className="h-5 w-5 text-red-500" />

              <h2 className="text-xl font-bold">Flagged Reviews</h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {flaggedReviews?.reviews?.length > 0 ? (
                flaggedReviews.reviews.map((review: any) => (
                  <Badge
                    key={review._id}
                    variant="destructive"
                    className="rounded-full px-4 py-2"
                  >
                    {review.comment}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No flagged reviews
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* TABLE */}

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold text-[#020e52]">
                  Reviewer
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Reviewee
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Rating
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Comment
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Status
                </TableHead>

                <TableHead className="text-right font-bold text-[#020e52]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.reviews?.length > 0 ? (
                data.reviews.map((review: any) => (
                  <TableRow key={review._id}>
                    <TableCell>{review?.reviewer?.name}</TableCell>

                    <TableCell>{review?.reviewee?.name}</TableCell>

                    <TableCell>⭐ {review.rating}</TableCell>

                    <TableCell className="max-w-75 truncate">
                      {review.feedback}
                    </TableCell>

                    <TableCell>
                      {review.isFlagged ? (
                        <Badge variant="destructive">Flagged</Badge>
                      ) : (
                        <Badge className="bg-green-600">Active</Badge>
                      )}
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-end">
                        <Button
                          variant="destructive"
                          className="rounded-xl"
                          onClick={() => deleteMutation.mutate(review._id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-lg font-medium text-muted-foreground"
                  >
                    No Reviews Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* PAGINATION */}

        <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 shadow-sm">
          <div className="flex flex-col">
            <p className="text-sm font-medium">
              Page {data?.currentPage} of {data?.totalPages}
            </p>

            <p className="text-xs text-muted-foreground">
              Total Reviews: {data?.totalReviews}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={page === data?.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          {/* LIMIT */}

          <div className="flex justify-end">
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));

                setPage(1);
              }}
              className="h-10 rounded-lg border bg-white px-3 text-sm outline-none"
            >
              <option value={5}>Show 5</option>

              <option value={10}>Show 10</option>

              <option value={15}>Show 15</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
