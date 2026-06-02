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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateSkill, useUpdateSkill } from "@/hooks/user/useSkill";

import { useSkillCategories } from "@/hooks/admin/useSkillCategory";

import { SkillFormValues } from "@/typescript/type/skill.type";
import { Spinner } from "../ui/spinner";

interface SkillDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: "create" | "edit";
  skill?: any;
}

export default function SkillDialog({
  open,
  onOpenChange,
  type = "create",
  skill,
}: SkillDialogProps) {
  const createMutation = useCreateSkill();

  const updateMutation = useUpdateSkill();

  const { data: categoryData } = useSkillCategories(1, 100);

  const { register, handleSubmit, reset, setValue, watch } =
    useForm<SkillFormValues>({
      defaultValues: {
        name: "",
        category: "",
        description: "",
      },
    });

  useEffect(() => {
    if (skill) {
      reset({
        name: skill.name,
        category: skill.category?._id || skill.category,
        description: skill.description,
      });
    } else {
      reset({
        name: "",
        category: "",
        description: "",
      });
    }
  }, [skill, reset, open]);

  const onSubmit = (data: any) => {
    const formData = new FormData();

    formData.append("name", data.name);

    formData.append("category", data.category);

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
          id: skill._id,
          data: formData,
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
            {type === "create" ? "Create Skill" : "Edit Skill"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* NAME */}

          <Input
            placeholder="Skill name"
            className="h-12 rounded-md"
            {...register("name")}
          />

          {/* CATEGORY SELECT */}
          <Select
            value={watch("category")}
            onValueChange={(value) => setValue("category", value)}
          >
            <SelectTrigger className="h-12 rounded-md w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>

            <SelectContent>
              {categoryData?.categories?.map((category: any) => (
                <SelectItem key={category._id} value={category._id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* DESCRIPTION */}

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
            {isPending ? (
              type === "create" ? (
                <Spinner />
              ) : (
                <Spinner />
              )
            ) : type === "create" ? (
              "Create Skill"
            ) : (
              "Update Skill"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
