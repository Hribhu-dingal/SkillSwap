import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";


const Bento = () => {
  return (
    <section className="w-full bg-[#F5F6FD] py-24">
      <div className="max-w-7xl mx-auto px-6 flex gap-6">
        {/* Left Card */}
        <div
          className="
            flex-1
            bg-[#EEF0FA]
            rounded-[34px]
            p-10
            relative
            overflow-hidden

            transition-all duration-300
            hover:-translate-y-2
            hover:shadow-xl
          "
        >
          {/* Top Icon */}
          <div
            className="
            h-14 w-14
            rounded-2xl
            bg-[#E1DEFF]
            flex items-center justify-center
            mb-10
          "
          >
            <Clock3 className="h-6 w-6 text-[#4338CA]" />
          </div>

          {/* Heading */}
          <h2
            className="
                text-4xl
                font-bold
                text-[#18346E]
                mb-8
                tracking-tight
            "
          >
            1 Token = 1 Hour
          </h2>

          {/* Description */}
          <p
            className="
            text-[20px]
            leading-14.5
            text-[#5067A5]
            max-w-3xl
            mb-16
          "
          >
            Every skill is valued equally by time. Whether you're teaching
            quantum physics or artisanal baking, one hour of your expertise
            earns you one token to spend on any other skill in our marketplace.
          </p>

          {/* Community */}
          <div className="flex items-center gap-5">
            {/* Avatars */}
            <div className="flex items-center -space-x-3">
              <Image
                src="/user/avatar1.jpg"
                alt="avatar"
                width={52}
                height={52}
                className="
                  rounded-full
                  border-4 border-white
                  object-cover
                "
              />

              <Image
                src="/user/avatar2.jpg"
                alt="avatar"
                width={52}
                height={52}
                className="
                  rounded-full
                  border-4 border-white
                  object-cover
                "
              />

              <div
                className="
                h-13 w-13
                rounded-2xl
                bg-[#E1DEFF]
                border-4 border-white
                flex items-center justify-center
              "
              >
                <ArrowRight className="h-5 w-5 text-[#4338CA]" />
              </div>
            </div>

            <p
              className="
              text-[#4338CA]
              font-semibold
              text-2xl
            "
            >
              Join 50k+ Curators
            </p>
          </div>
        </div>

        {/* Right CTA Card */}
        <div
          className="
            w-107.5
            rounded-[34px]
            bg-linear-to-br
            from-[#4338CA]
            to-[#4F46E5]
            p-10
            text-white
            transition-all duration-300
            hover:-translate-y-2
            hover:shadow-xl
          "
        >
          <h3 className="text-4xl font-bold mb-8">Onboarding Bonus</h3>

          <p
            className="
            text-indigo-100
            text-md
            leading-10
            mb-16
          "
          >
            Complete your profile and host your first intro session to receive a
            welcome gift.
          </p>

          <h2
            className="
            text-4xl
            font-bold
            leading-none
            mb-5
          "
          >
            +2 Tokens
          </h2>

          <p
            className="
            text-indigo-100
            text-md
            mb-16
          "
          >
            Start your journey with two free hours of learning.
          </p>

          <Button
            className="
              w-full
              h-16
              rounded-2xl
              bg-white
              text-[#4338CA]
              text-xl
              font-semibold
              hover:bg-indigo-50
            "
          >
            Claim Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Bento;
