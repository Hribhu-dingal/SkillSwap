"use client";

import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import { Skeleton } from "@/components/ui/skeleton";
import { useSessions } from "@/hooks/admin/session";



export default function SessionsPage() {
  const [page, setPage] =
    useState(1);

  const [limit, setLimit] =
    useState(5);

  const { data, isLoading } =
    useSessions(page);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-full bg-white p-6 shadow-sm">
          <Skeleton className="h-8 w-40 rounded-xl bg-gray-200" />

          <Skeleton className="mt-4 h-4 w-full rounded-xl bg-gray-200" />

          <Skeleton className="mt-2 h-4 w-full rounded-xl bg-gray-200" />

          <Skeleton className="mt-2 h-4 w-full rounded-xl bg-gray-200" />

          <Skeleton className="mt-6 h-10 w-28 rounded-xl bg-gray-200" />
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
            <h1 className="text-3xl font-bold text-[#4338CA]">
              Sessions
            </h1>

            <p className="text-muted-foreground">
              Manage learning sessions
            </p>
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold text-[#020e52]">
                  Title
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Learner
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Teacher
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Skill
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Duration
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Status
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Start Time
                </TableHead>

                <TableHead className="font-bold text-[#020e52] text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.sessions
                ?.length > 0 ? (
                data.sessions.map(
                  (
                    session: any
                  ) => (
                    <TableRow
                      key={
                        session._id
                      }
                    >
                      <TableCell className="font-medium">
                        {
                          session.title
                        }
                      </TableCell>

                      <TableCell>
                        {
                          session
                            ?.learner
                            ?.name
                        }
                      </TableCell>

                      <TableCell>
                        {
                          session
                            ?.teacher
                            ?.name
                        }
                      </TableCell>

                      <TableCell>
                        {
                          session
                            ?.skill
                            ?.name
                        }
                      </TableCell>

                      <TableCell>
                        {
                          session.duration
                        }{" "}
                        mins
                      </TableCell>

                      <TableCell>
                        <Badge className="rounded-full bg-[#4338CA]">
                          {session.status ||
                            "Pending"}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        {new Date(
                          session.startTime
                        ).toLocaleString()}
                      </TableCell>

                      <TableCell>
                        <div className="flex justify-end gap-3">
                          <Button
                            variant="outline"
                            className="rounded-xl"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                )
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-32 text-center text-lg font-medium text-muted-foreground"
                  >
                    No Sessions Found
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
              Page{" "}
              {
                data?.currentPage
              }{" "}
              of{" "}
              {
                data?.totalPages
              }
            </p>

            <p className="text-xs text-muted-foreground">
              Total Sessions:{" "}
              {
                data?.totalSessions
              }
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={
                page === 1
              }
              onClick={() =>
                setPage(
                  (prev) =>
                    prev - 1
                )
              }
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={
                page ===
                data?.totalPages
              }
              onClick={() =>
                setPage(
                  (prev) =>
                    prev + 1
                )
              }
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          {/* LIMIT */}

          <div className="flex justify-end">
            <select
              value={limit}
              onChange={(
                e
              ) => {
                setLimit(
                  Number(
                    e.target
                      .value
                  )
                );

                setPage(1);
              }}
              className="h-10 rounded-lg border bg-white px-3 text-sm outline-none"
            >
              <option value={5}>
                Show 5
              </option>

              <option value={10}>
                Show 10
              </option>

              <option value={15}>
                Show 15
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}