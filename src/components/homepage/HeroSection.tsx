import { Button } from "../ui/button";
import { ArrowBigRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  
  return (
    <section className="w-full min-h-screen py-8 px-12 md-px-4 flex justify-center ">
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-16">
        {/* Left Content */}
        <div className="flex-1 ">
          <span
            className="
            inline-block
            px-4 py-2
            rounded-full
            bg-indigo-50
            text-[#455367]
            text-sm
            font-semibold
          "
          >
            The Future of Peer Learning
          </span>

          <div className="space-y-2">
            <h1
              className="
              text-5xl md:text-7xl
              font-bold
              leading-tight
              text-[#113069]
            "
            >
              Learn anything, <br />
              teach <p className="text-[#4338CA]">everything.</p>
            </h1>
          </div>

          <p
            className="
            text-lg
            leading-8
            text-[#445D99]
            max-w-xl
          "
          >
            Join the world's premier peer-to-peer barter network. Exchange your
            expertise for new skills in a global community where time is the
            only currency.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button
              className="
                bg-[#4338CA]
                hover:bg-[#372fb3]
                rounded-md
                px-8
                h-12
                font-semibold
              "
            >
              Get Started Free
            </Button>

            <Link href="/how-it-works">
            <Button
              className="
                rounded-md
                px-8
                h-12
                bg-[#E2E7FF]
                text-[#4338CA]
                font-semibold
                hover:bg-indigo-50
              "
            >
              How it Works <ArrowBigRight />
            </Button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 ">
          <Image
            src="/user/HeroSection.png"
            alt="Hero section image"
            width={576}
            height={100}
            className="
              mid-w-full
              rounded-3xl
              object-cover
            "
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
