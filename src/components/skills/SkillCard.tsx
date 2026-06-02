"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDeleteSkill } from "@/hooks/user/useSkill";



interface SkillCardProps {
  skill: any;
}

export default function SkillCard({
  skill,
}: SkillCardProps) {
  const deleteMutation =
    useDeleteSkill();

  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {skill.name}
          </h2>

          <p className="mt-3 text-sm text-muted-foreground">
            {skill.description}
          </p>
        </div>

        <Badge>
          {skill.category}
        </Badge>
      </div>

      <Button
        variant="destructive"
        className="mt-6 rounded-2xl"
        onClick={() =>
          deleteMutation.mutate(skill._id)
        }
      >
        Delete
      </Button>
    </div>
  );
}