"use client";

import { useParams } from "next/navigation";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSingleSkill } from "@/hooks/user/useSkill";

const SingleSkill = () => {
  const params = useParams();

  const { data: skill, isLoading, isError } = useSingleSkill(
    params.id as string
  );

  // LOADING
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FF]">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#4F46E5] border-t-transparent" />
      </div>
    );
  }

  // ERROR
  if (isError || !skill) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FF]">
        <h2 className="text-3xl font-bold text-[#18346E]">
          Skill not found
        </h2>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#F5F7FF] px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <Card className="overflow-hidden rounded-[32px] border-0 bg-white shadow-[0_20px_80px_rgba(67,56,202,0.08)]">
          {/* IMAGE */}
          <div className="relative aspect-16/7 w-full overflow-hidden bg-[#EEF0FA]">
            {skill.image ? (
              <img
                src={skill.image}
                alt={skill.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-7xl font-bold text-[#4F46E5]">
                {skill.name?.charAt(0)}
              </div>
            )}

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/30" />

            {/* CATEGORY */}
            <span className="absolute left-6 top-6 z-20 rounded-full bg-white px-5 py-2 text-sm font-bold text-[#18346E] shadow-lg">
              {skill.category?.name || "General"}
            </span>
          </div>

          {/* CONTENT */}
          <CardContent className="p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              {/* LEFT */}
              <div className="flex-1">
                <h1 className="text-5xl font-bold text-[#18346E]">
                  {skill.name}
                </h1>

                <p className="mt-6 text-lg leading-8 text-[#5067A5]">
                  {skill.description || "No description available."}
                </p>

                <div className="mt-8 flex flex-wrap gap-6">
                  {/* LEVEL */}
                  <div className="rounded-2xl bg-[#EEF0FA] px-6 py-4">
                    <p className="text-sm text-[#7B88B6]">Level</p>

                    <h3 className="mt-1 text-xl font-bold text-[#18346E]">
                      {skill.level}
                    </h3>
                  </div>

                  {/* POPULARITY */}
                  <div className="rounded-2xl bg-[#FFF7E6] px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />

                      <span className="text-xl font-bold text-[#18346E]">
                        {skill.popularityScore || 4.8}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#7B88B6]">
                      Popularity Score
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-4">
                <Button className="h-14 rounded-2xl bg-[#4F46E5] px-10 text-lg font-semibold text-white hover:bg-[#4338CA]">
                  Start Learning
                </Button>

                <Button
                  variant="outline"
                  className="h-14 rounded-2xl border-[#4F46E5] text-lg font-semibold text-[#4F46E5]"
                >
                  Contact Mentor
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SingleSkill;