"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/services/validations/loginSchema";
import { LoginPayload } from "@/typescript/type/auth.type";
import { toast } from "sonner";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export default function LoginForm() {
  const router = useRouter();
  const { login, loading } = useAuthStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginPayload) => {
    try {
      const response = await login(data);
      // console.log("response in login page", response);
      if (response.user.role === "user" && !response.user.profileCompleted) {
        router.push("/complete-profile");
      } else if (response.user.role === "admin") {
        router.push("/admin/dashboard");
      } else if (response.user.role === "superadmin") {
        router.push("/superadmin/dashboard");
      } else {
        router.push("/");
      }
      toast.success("Login successfull")
      reset()
    } catch (error) {
      toast.error("Failed to Login");
      console.log("error", error);
    }
  };

  return (
    <section className="bg-[#F5F7FF] flex items-center justify-center px-4 py-10">
      <div
        className={`
          w-full
          max-w-4xl
          bg-white
          rounded-[36px]
          overflow-hidden
          shadow-[0_20px_80px_rgba(67,56,202,0.08)]
          flex
        `}
      >
        {/* Left Side */}
        <div
          className={`
            hidden
            lg:flex
            w-1/2
            bg-linear-to-br
            from-[#4338CA]
            to-[#5B52F5]
            p-10
            flex-col
            justify-between
            relative
            overflow-hidden
          `}
        >
          {/* Blur */}
          <div
            className={`
              absolute
              -top-24
              -right-24
              h-72
              w-72
              rounded-full
              bg-white/10
              blur-3xl
            `}
          />

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white leading-tight">
              Welcome Back to
              <br />
              SkillSwap+
            </h2>

            <p className="mt-8 text-md leading-9 text-white/80 max-w-md">
              Continue your learning journey and connect with creators, mentors,
              and learners from around the world.
            </p>
          </div>

          {/* Bottom Card */}
          <div
            className={`
              relative
              z-10
              bg-white/10
              backdrop-blur-md
              border
              border-white/10
              rounded-3xl
              p-6
              flex
              flex-col
              gap-4
            `}
          >
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-400" />

              <span className="text-white text-sm">
                50,000+ Active Curators
              </span>
            </div>

            <p className="text-white/75 leading-7 text-xs">
              Learn anything, teach everything, and grow together inside the
              world's smartest barter-based learning community.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div
          className={`
            w-full
            lg:w-1/2
            p-8
            md:p-10
            flex
            flex-col
            justify-center
          `}
        >
          {/* Top */}
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-[#18346E]">Login</h1>

            <p className="mt-3 text-[#6B7AA8] text-sm">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-7"
          >
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#18346E]">
                Email Address
              </label>

              <Input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className={`
                  h-14
                  rounded-xl
                  border-[#D9E1F2]
                  bg-[#F9FBFF]
                  focus-visible:ring-[#4338CA]
                `}
              />

              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-[#18346E]">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className={`
                    text-sm
                    text-[#4338CA]
                    hover:underline
                  `}
                >
                  Forgot Password?
                </Link>
              </div>

              <Input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className={`
                  h-14
                  rounded-xl
                  border-[#D9E1F2]
                  bg-[#F9FBFF]
                  focus-visible:ring-[#4338CA]
                `}
              />

              {errors.password && (
                <span className="text-sm text-red-500">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className={`
                h-14
                rounded-xl
                text-base
                font-semibold
                bg-[#4338CA]
                transition-all
                duration-300
                hover:bg-[#372fb3]
                hover:shadow-xl
                hover:scale-[1.01]
              `}
            >
              {loading ? <Spinner /> : "Login"}
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#E2E8F5]" />

              <span className="text-sm text-[#94A3B8]">OR</span>

              <div className="h-px flex-1 bg-[#E2E8F5]" />
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="outline"
              className={`
                h-14
                rounded-xl
                border-[#D9E1F2]
                hover:bg-[#F8FAFF]
              `}
              onClick={() => {
                window.location.href = "http://localhost:3015/google";
              }}
            >
              Continue with Google
            </Button>

            {/* Bottom */}
            <p className="text-center text-[#6B7AA8]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className={`
                  font-semibold
                  text-[#4338CA]
                  hover:underline
                `}
              >
                Create Account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
