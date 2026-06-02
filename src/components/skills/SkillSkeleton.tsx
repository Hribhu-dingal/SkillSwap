import { Skeleton } from "@/components/ui/skeleton";

export default function SkillSkeleton() {
  return (
    <div className="flex flex-wrap gap-6">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="w-full rounded-3xl border bg-white p-6 shadow-sm sm:w-[48%] lg:w-[31%]"
        >
          <Skeleton className="h-8 w-40 rounded-xl bg-gray-200" />

          <Skeleton className="mt-4 h-4 w-full rounded-xl bg-gray-200" />

          <Skeleton className="mt-2 h-4 w-3/4 rounded-xl bg-gray-200" />

          <Skeleton className="mt-6 h-10 w-28 rounded-2xl bg-gray-200" />
        </div>
      ))}
    </div>
  );
}
