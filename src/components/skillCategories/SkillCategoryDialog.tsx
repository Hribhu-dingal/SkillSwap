"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCreateSkillCategory, useUpdateSkillCategory } from "@/hooks/admin/useSkillCategory";
import { SkillCategoryFormValues } from "@/typescript/type/skillCategory.type";
import { Spinner } from "../ui/spinner";



interface SkillCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: "create" | "edit";
  skillCategory?: any;
}


export default function SkillCategoryDialog({
  open,
  onOpenChange,
  type = "create",
  skillCategory,
}: SkillCategoryDialogProps) {
  const createMutation = useCreateSkillCategory();
  const updateMutation = useUpdateSkillCategory();
  const { register, handleSubmit, reset } = useForm<SkillCategoryFormValues>({
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (skillCategory) {
      reset({
        name: skillCategory.name,
        description: skillCategory.description,
      });
    } else {
      reset({
        name: "",
        description: "",
      });
    }
  }, [skillCategory, reset, open]);

  const onSubmit = (data: any) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description);

    if (data.image && data.image[0]) {
      formData.append("image", data.image[0]);
    }

    // CREATE
    if (type === "create") {
      createMutation.mutate(formData, {
        onSuccess: () => {
          reset();

          onOpenChange(false);
        },
      });
    }

    // UPDATE
    else {
      updateMutation.mutate(
        {
          id: skillCategory._id,
          formData: formData,
        },
        {
          onSuccess: () => {
            onOpenChange(false);
          },
        },
      );
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#4338CA]">
            {type === "create" ? "Create Skill Category" : "Edit Skill Category"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            placeholder="Skill Category"
            className="h-12 rounded-md"
            {...register("name")}
          />

          <Textarea
            placeholder="Description"
            className="min-h-30 rounded-md"
            {...register("description")}
          />

          {/* IMAGE */}

          <Input
            type="file"
            accept="image/*"
            className="rounded-md"
            {...register("image")}
          />

          <Button
            type="submit"
            disabled={isPending}
            className="h-12 w-full rounded-xl bg-[#4338CA]"
          >
            {isPending
              ? type === "create"
                ? <Spinner/>
                : <Spinner/>
              : type === "create"
                ? "Create Category"
                : "Update Category"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
