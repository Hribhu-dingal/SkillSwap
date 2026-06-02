"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Skeleton } from "@/components/ui/skeleton";

import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Unlock,
} from "lucide-react";

import {
  useBlockUser,
  useUnblockUser,
  useUsers,
} from "@/hooks/admin/useUser";

export default function UsersPage() {
  const [page, setPage] = useState(1);

  const [limit, setLimit] = useState(5);

  const { data, isLoading } = useUsers(page, limit);

  const blockMutation = useBlockUser();

  const unblockMutation = useUnblockUser();

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-full rounded-xl bg-white p-6 shadow-sm">
          <Skeleton className="h-8 w-40 rounded-xl bg-gray-200" />

          <Skeleton className="mt-4 h-4 w-full rounded-xl bg-gray-200" />

          <Skeleton className="mt-2 h-4 w-full rounded-xl bg-gray-200" />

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
              User Management
            </h1>

            <p className="text-muted-foreground">
              Manage platform users
            </p>
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold text-[#020e52]">
                  Image
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Name
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Email
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Role
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Status
                </TableHead>

                <TableHead className="text-center font-bold text-[#020e52]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.users?.length > 0 ? (
                data.users.map((user: any) => (
                  <TableRow key={user._id}>
                    {/* IMAGE */}

                    <TableCell>
                      <img
                        src={
                          user?.image ||
                          "/placeholder-user.png"
                        }
                        alt={user?.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    </TableCell>

                    {/* NAME */}

                    <TableCell className="font-medium">
                      {user?.name}
                    </TableCell>

                    {/* EMAIL */}

                    <TableCell>
                      {user?.email}
                    </TableCell>

                    {/* ROLE */}

                    <TableCell className="capitalize">
                      {user?.role}
                    </TableCell>

                    {/* STATUS */}

                    <TableCell>
                      {user?.isBlocked ? (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-600">
                          Blocked
                        </span>
                      ) : (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600">
                          Active
                        </span>
                      )}
                    </TableCell>

                    {/* ACTIONS */}

                    <TableCell>
                      <div className="flex justify-center gap-3">
                        {user?.isBlocked ? (
                          <Button
                            size="icon"
                            variant="outline"
                            className="rounded-lg"
                            disabled={
                              unblockMutation.isPending
                            }
                            onClick={() =>
                              unblockMutation.mutate(
                                user._id,
                              )
                            }
                          >
                            <Unlock className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button
                            size="icon"
                            variant="destructive"
                            className="rounded-lg"
                            disabled={
                              blockMutation.isPending
                            }
                            onClick={() =>
                              blockMutation.mutate(
                                user._id,
                              )
                            }
                          >
                            <Lock className="h-4 w-4" />
                          </Button>
                        )}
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
                    No Users Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* PAGINATION */}

        <div className="flex items-center justify-between rounded-xl border bg-white px-6 py-4 shadow-sm">
          {/* PAGE INFO */}

          <div className="flex flex-col">
            <p className="text-sm font-medium">
              Page {data?.currentPage} of{" "}
              {data?.totalPages}
            </p>

            <p className="text-xs text-muted-foreground">
              Total Users: {data?.totalUsers}
            </p>
          </div>

          {/* BUTTONS */}

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() =>
                setPage((prev) => prev - 1)
              }
            >
              <ChevronLeft className="mr-1 h-4 w-4" />

              Previous
            </Button>

            <Button
              variant="outline"
              size="sm"
              disabled={
                page === data?.totalPages
              }
              onClick={() =>
                setPage((prev) => prev + 1)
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
              onChange={(e) => {
                setLimit(Number(e.target.value));

                setPage(1);
              }}
              className="h-10 rounded-lg border bg-white px-3 text-sm outline-none"
            >
              <option value={5}>Show 5</option>

              <option value={10}>Show 10</option>

              <option value={15}>Show 15</option>

              <option value={20}>Show 20</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}