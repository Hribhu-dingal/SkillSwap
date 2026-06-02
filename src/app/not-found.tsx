"use client";

import Lottie from "lottie-react";

import notFound from "@/services/json/404 error with cute panda.json";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <div className="w-100">
        <Lottie
          animationData={notFound}
          loop={true}
        />
      </div>

      <h1 className="mt-4 text-4xl font-bold">
        Page Not Found
      </h1>

            <p className="mt-3 text-center text-[#6B7AA8]">
        The page you are looking for does not exist.
      </p>

      <Link href="/">
        <Button className="mt-6 rounded-xl bg-[#4338CA] px-6">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}