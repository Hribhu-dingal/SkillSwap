"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "@/services/validations/registerSchema";
import {
  RegisterFormValues,
  RegisterPayload,
} from "@/typescript/type/auth.type";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
// import { useState } from "react";

export default function Register() {
  // const [preview, setPreview] = useState<string | null>(null);
  const { loading, error, registerUser } = useAuthStore();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    // setValue,
    reset,
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema) as any,
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    // console.log("data coming in register",data);
    try {
      const payload: RegisterPayload = {
        name: data.name,
        email: data.email,
        password: data.password,
        image: data.image?.[0] || null,
      };
      const response = await registerUser(payload);
      // console.log("response in register page", response);
      if (response.user) {
        toast.success(response.message);
        reset();
        router.push("/login");
      }
    } catch (error) {
      toast.error("Failed to register");
      console.log("error", error);
    }
    reset();
  };

  return (
    <section className="bg-[#F5F7FF] flex items-center justify-center px-4 py-4">
      <div className="w-full max-w-4xl bg-white rounded-[36px] overflow-hidden shadow-[0_20px_80px_rgba(67,56,202,0.08)] flex">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex w-1/2 bg-linear-to-br from-[#4338CA] to-[#5B52F5] p-8 flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white leading-tight">
              Join SkillSwap+
            </h2>

            <p className="mt-8 text-md leading-9 text-white/80 max-w-md">
              Start exchanging skills, build your network, and grow with a
              global learning community.
            </p>
          </div>

          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-6 flex flex-col gap-4">
            <span className="text-white font-medium text-sm">
              🚀 Learn Faster. Teach Better.
            </span>

            <p className="text-white/75 leading-7 text-xs">
              Join thousands of learners and creators sharing knowledge across
              the world.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 p-8 md:p-8 flex flex-col justify-center">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-[#18346E]">Register</h1>

            <p className="mt-3 text-[#6B7AA8]">
              Create your account to get started.
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            {/* NAME */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#18346E]">
                Full Name
              </label>

              <Input
                placeholder="Enter your name"
                {...register("name")}
                className="h-14 rounded-xl border-[#D9E1F2] bg-[#F9FBFF] focus-visible:ring-[#4338CA]"
              />

              {errors.name && (
                <span className="text-sm text-red-500">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#18346E]">
                Email
              </label>

              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="h-14 rounded-xl border-[#D9E1F2] bg-[#F9FBFF] focus-visible:ring-[#4338CA]"
              />

              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#18346E]">
                Password
              </label>

              <Input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="h-14 rounded-xl border-[#D9E1F2] bg-[#F9FBFF] focus-visible:ring-[#4338CA]"
              />

              {errors.password && (
                <span className="text-sm text-red-500">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* IMAGE */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#18346E]">
                Profile Image (optional)
              </label>

              <Input
                type="file"
                accept="image/*"
                {...register("image")}
                className="h-12 rounded-xl border-[#D9E1F2] bg-[#F9FBFF] file:mr-4  file:mt-2 file:px-4 file:border-0 file:bg-[#deddf1] file:text-black file:rounded-lg"
              />
            </div>

            {/* SUBMIT */}
            <Button
              type="submit"
              className="h-14 rounded-xl text-base font-semibold bg-[#4338CA] hover:bg-[#372fb3] hover:shadow-xl hover:scale-[1.01] transition-all"
              disabled={loading}
            >
              {loading ? <Spinner /> : "Create Account"}
            </Button>

            {/* LOGIN LINK */}
            <p className="text-center text-[#6B7AA8]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#4338CA] hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
