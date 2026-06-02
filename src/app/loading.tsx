"use clint"
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* TOP HEADER */}

        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <Skeleton className="h-8 w-56 rounded-xl" />

            <Skeleton className="h-4 w-72 rounded-xl" />
          </div>

          <Skeleton className="h-12 w-36 rounded-xl" />
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="space-y-4">
                <Skeleton className="h-4 w-24 rounded-xl" />

                <Skeleton className="h-10 w-20 rounded-xl" />

                <Skeleton className="h-3 w-32 rounded-xl" />
              </div>
            </div>
          ))}
        </div>

        {/* TABLE */}

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-6 w-40 rounded-xl" />

            <Skeleton className="h-10 w-28 rounded-xl" />
          </div>

          <div className="space-y-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4"
              >
                <Skeleton className="h-12 w-12 rounded-full" />

                <Skeleton className="h-4 flex-1 rounded-xl" />

                <Skeleton className="h-4 w-32 rounded-xl" />

                <Skeleton className="h-10 w-24 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}