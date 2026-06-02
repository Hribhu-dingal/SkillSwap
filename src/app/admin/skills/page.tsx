"use client";

import { useState } from "react";
import SkillDialog from "@/components/skills/SkillDialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeleteSkill, useSkills } from "@/hooks/user/useSkill";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";

export default function SkillsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [dialog, setDialog] = useState({
    open: false,
    type: "create",
    skill: null,
  });

  const { data, isLoading } = useSkills(page, limit);
  const deleteMutation = useDeleteSkill();

  if (isLoading) {
    return (
      <div className="p-6">
        <div
          // key={item}
          className="w-full  bg-white p-6 shadow-sm "
        >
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
            <h1 className="text-3xl font-bold text-[#4338CA]">Skills</h1>

            <p className="text-muted-foreground">Manage skills</p>
          </div>

          <Button
            className="rounded-md bg-[#4338CA] p-4"
            onClick={() =>
              setDialog({
                open: true,

                type: "create",

                skill: null,
              })
            }
          >
            Create Skill
          </Button>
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
                  Skill
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Category
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Description
                </TableHead>

                <TableHead className="font-bold text-[#020e52]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.skills?.length > 0 ? (
                data.skills.map((skill: any) => (
                  <TableRow key={skill._id}>
                    <TableCell>
                      <img
                        src={skill.image}
                        alt={skill.name}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                    </TableCell>

                    <TableCell>{skill.name}</TableCell>

                    <TableCell>{skill?.category?.name}</TableCell>

                    <TableCell className="max-w-75 truncate">
                      {skill.description}
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-end gap-3">
                        <Button
                          variant="outline"
                          className="rounded-xl"
                          onClick={() =>
                            setDialog({
                              open: true,
                              type: "edit",
                              skill,
                            })
                          }
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="destructive"
                          className="rounded-xl"
                          onClick={() => deleteMutation.mutate(skill._id)}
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
                    colSpan={5}
                    className="h-32 text-center text-lg font-medium text-muted-foreground"
                  >
                    No Data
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
              Page {data?.currentPage} of {data.totalPages}
            </p>

            <p className="text-xs text-muted-foreground">
              Total Categories: {data?.totalSkills}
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
              disabled={page === data?.pagination?.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          {/* LIMIT SELECT */}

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

              <option value={20}>Show 15</option>
            </select>
          </div>
        </div>
      </div>

      {/* DIALOG */}

      <SkillDialog
        open={dialog.open}
        onOpenChange={(open) =>
          setDialog((prev) => ({
            ...prev,
            open,
          }))
        }
        type={dialog.type as "create" | "edit"}
        skill={dialog.skill}
      />
    </div>
  );
}
