"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/store/useAuthStore";
import { useSkills, useSkillsUser } from "@/hooks/user/useSkill";

type CompleteProfileForm = {
  bio: string;
  location: string;
  skillsOffered: string[];
  skillsWanted: string[];
  image?: FileList;
};

export default function CompleteProfilePage() {
  const router = useRouter();
  const { completeProfile, loading } = useAuthStore();
  const { data: skillsData } = useSkillsUser();
  // console.log("skills in dialog",skillsData);
  
  const { register, handleSubmit, reset } = useForm<CompleteProfileForm>();
  const [skillsOffered, setSkillsOffered] = useState<string[]>([]);
  const [skillsWanted, setSkillsWanted] = useState<string[]>([]);
  const onSubmit = async (data: CompleteProfileForm) => {
    try {
      const formData = new FormData();

      formData.append("bio", data.bio);

      formData.append("location", data.location);

      formData.append("skillsOffered", JSON.stringify(skillsOffered));

      formData.append("skillsWanted", JSON.stringify(skillsWanted));

      if (data.image?.[0]) {
        formData.append("image", data.image[0]);
      }

      const response = await completeProfile(formData);

      if (response.success) {
        toast.success(response.message);

        reset();

        router.push("/");
      }
    } catch (error) {
      console.log(error);

      toast.error("Failed to complete profile");
    }
  };

  return (
    <section className="min-h-screen bg-[#F5F7FF] flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#4338CA]">
            Complete Your Profile
          </h1>

          <p className="text-[#6B7AA8] mt-2">Add your details to continue.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          {/* BIO */}

          <div className="flex flex-col gap-2">
            <label className="font-medium text-[#18346E]">Bio</label>

            <Input
              {...register("bio")}
              placeholder="Tell something about yourself"
              className="h-14 rounded-xl"
            />
          </div>

          {/* LOCATION */}

          <div className="flex flex-col gap-2">
            <label className="font-medium text-[#18346E]">Location</label>

            <Input
              {...register("location")}
              placeholder="Enter your location"
              className="h-14 rounded-xl"
            />
          </div>

          {/* SKILLS OFFERED */}

          <div className="flex flex-col gap-2">
            <label className="font-medium text-[#18346E]">Skills Offered</label>

            <Select
              onValueChange={(value) => {
                if (!skillsOffered.includes(value)) {
                  setSkillsOffered([...skillsOffered, value]);
                }
              }}
            >
              <SelectTrigger className="h-18 rounded-xl w-full">
                <SelectValue placeholder="Select offered skills" />
              </SelectTrigger>

              <SelectContent>
                {skillsData?.skills?.map((skill: any) => (
                  <SelectItem key={skill._id} value={skill._id}>
                    {skill.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex flex-wrap gap-2">
              {skillsOffered.map((skillId) => {
                const skill = skillsData?.skills?.find(
                  (s: any) => s._id === skillId,
                );

                return (
                  <div
                    key={skillId}
                    className="rounded-full bg-[#EEF2FF] px-4 py-2 text-sm font-medium text-[#4338CA]"
                  >
                    {skill?.name}
                  </div>
                );
              })}
            </div>
          </div>

          {/* SKILLS WANTED */}

          <div className="flex flex-col gap-2">
            <label className="font-medium text-[#18346E]">Skills Wanted</label>

            <Select
              onValueChange={(value) => {
                if (!skillsWanted.includes(value)) {
                  setSkillsWanted([...skillsWanted, value]);
                }
              }}
            >
              <SelectTrigger className="h-18 rounded-xl w-full">
                <SelectValue placeholder="Select wanted skills" />
              </SelectTrigger>

              <SelectContent>
                {skillsData?.skills?.map((skill: any) => (
                  <SelectItem key={skill._id} value={skill._id}>
                    {skill.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex flex-wrap gap-2">
              {skillsWanted.map((skillId) => {
                const skill = skillsData?.skills?.find(
                  (s: any) => s._id === skillId,
                );

                return (
                  <div
                    key={skillId}
                    className="rounded-full bg-[#EEF2FF] px-4 py-2 text-sm font-medium text-[#4338CA]"
                  >
                    {skill?.name}
                  </div>
                );
              })}
            </div>
          </div>

          {/* BUTTON */}

          <Button
            type="submit"
            disabled={loading}
            className="h-14 rounded-xl bg-[#4338CA] hover:bg-[#372fb3]"
          >
            {loading ? <Spinner /> : "Complete Profile"}
          </Button>
        </form>
      </div>
    </section>
  );
}
