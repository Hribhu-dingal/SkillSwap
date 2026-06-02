"use client";

import Link from "next/link";

import { AlertTriangle, RefreshCcw, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  console.log("error", error.message);

  return (
    <section
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-[#F5F7FF]
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-xl
          bg-white
          rounded-[32px]
          shadow-[0_20px_80px_rgba(67,56,202,0.08)]
          p-10
          flex
          flex-col
          items-center
          text-center
          relative
          overflow-hidden
        "
      >
        {/* Background Blur */}
        <div
          className="
            absolute
            -top-24
            -right-24
            h-72
            w-72
            rounded-full
            bg-[#4338CA]/10
            blur-3xl
          "
        />

        {/* Icon */}
        <div
          className="
            relative
            z-10
            h-24
            w-24
            rounded-full
            bg-[#EEF0FA]
            flex
            items-center
            justify-center
            mb-8
          "
        >
          <AlertTriangle className="h-12 w-12 text-[#4338CA]" />
        </div>

        {/* Heading */}
        <h1
          className="
            relative
            z-10
            text-4xl
            font-bold
            text-[#18346E]
          "
        >
          Something went wrong
        </h1>

        {/* Message */}
        <p
          className="
            relative
            z-10
            mt-5
            text-[#6B7AA8]
            leading-8
            max-w-md
          "
        >
          {error.message || "An unexpected error occurred. Please try again."}
        </p>

        {/* Actions */}
        <div
          className="
            relative
            z-10
            flex
            items-center
            gap-4
            mt-10
          "
        >
          <Button
            onClick={() => reset()}
            className="
              h-12
              px-6
              rounded-xl
              bg-[#4338CA]
              hover:bg-[#372fb3]
              transition-all
              duration-300
              hover:scale-[1.02]
              hover:shadow-lg
            "
          >
            <RefreshCcw className="h-4 w-4 mr-2" />
            Retry
          </Button>

          <Link href="/">
            <Button
              variant="outline"
              className="
                h-12
                px-6
                rounded-xl
                border-[#D9E1F2]
                hover:bg-[#F8FAFF]
              "
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back Home
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Error;
