import { Check } from "lucide-react";

import { Button } from "../ui/button";

const Subscription = () => {
  return (
    <section className="w-full bg-[#F5F6FD] py-28 overflow-hidden">
      <div className="w-full mx-auto px-6 flex flex-col items-center">
        {/* Badge */}
        <div
          className="
          px-6 py-2
          rounded-full
          bg-[#e0e0e0]
          text-[#5B667E]
          text-sm
          font-semibold
          tracking-[2px]
          uppercase
          mb-8
        "
        >
          Optional Add-ons
        </div>

        {/* Heading */}
        <h2
          className="
          text-4xl
          font-bold
          text-[#18346E]
          text-center
          mb-6
          tracking-tight
        "
        >
          The Premium Curator Experience
        </h2>

        <p
          className="
          text-slate-500
          text-md
          text-center
          mb-24
        "
        >
          Boost your profile visibility and unlock advanced matching algorithms.
        </p>

        {/* Pricing Cards */}
        <div
          className="
          w-full
          flex items-center justify-center
          gap-8
          relative

        "
        >
          {/* Essential */}
          <div
            className="
              flex-1
              bg-white
              rounded-[28px]
              p-10
              shadow-sm
              border border-[#ECEFFC]

              transition-all duration-300
              hover:-translate-y-3
              hover:shadow-xl
            "
          >
            <h3 className="text-[#5067A5] text-2xl font-semibold mb-5">
              Essential
            </h3>

            <div className="flex items-end mb-10">
              <span className="text-5xl font-bold text-[#18346E]">$0</span>

              <span className="text-[#5067A5] text-2xl">/mo</span>
            </div>

            <div className="flex flex-col gap-7 mb-16">
              {[
                "Unlimited Skill Swaps",
                "Community Access",
                "Standard Matching",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div
                    className="
                    h-7 w-7
                    rounded-full
                    bg-[#4F46E5]
                    flex items-center justify-center
                  "
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>

                  <span className="text-[#18346E] text-xl">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              className="
                w-full
                h-16
                rounded-2xl
                bg-[#EEF0FA]
                text-[#4338CA]
                text-xl
                font-semibold
                hover:bg-[#E4E8FF]
              "
            >
              Current Plan
            </Button>
          </div>

          {/* Curator Pro */}
          <div
            className="
              flex-1
              relative
              bg-white
              rounded-[30px]
              p-10
              border-2 border-[#4F46E5]
              scale-[1.03]
              z-10

              transition-all duration-300
              hover:-translate-y-3
              hover:shadow-xl
            "
          >
            {/* Popular Badge */}
            <div
              className="
              absolute
              left-1/2
              -translate-x-1/2
              -top-5
              px-7 py-2
              rounded-full
              bg-[#4F46E5]
              text-white
              text-sm
              font-semibold
              uppercase
            "
            >
              Most Popular
            </div>

            <h3 className="text-[#4F46E5] text-2xl font-semibold mb-5">
              Curator Pro
            </h3>

            <div className="flex items-end mb-10">
              <span className="text-5xl font-bold text-[#18346E]">$12</span>

              <span className="text-[#5067A5] text-2xl">/mo</span>
            </div>

            <div className="flex flex-col gap-7 mb-16">
              {[
                "Featured Profile Badge",
                "Priority Search Result",
                "AI-Powered Skill Matching",
                "Zero Transaction Fees",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div
                    className="
                    h-7 w-7
                    rounded-full
                    bg-[#4F46E5]
                    flex items-center justify-center
                  "
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>

                  <span className="text-[#18346E] text-xl">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              className="
                w-full
                h-16
                rounded-2xl
                bg-[#4F46E5]
                text-white
                text-xl
                font-semibold
                hover:bg-[#4338CA]
              "
            >
              Upgrade to Pro
            </Button>
          </div>

          {/* Institute */}
          <div
            className="
              flex-1
              bg-white
              rounded-[28px]
              p-10
              shadow-sm
              border border-[#ECEFFC]

              transition-all duration-300
              hover:-translate-y-3
              hover:shadow-xl
            "
          >
            <h3 className="text-[#5067A5] text-2xl font-semibold mb-5">
              Institute
            </h3>

            <div className="flex items-end mb-10">
              <span className="text-4xl font-bold text-[#18346E]">$49</span>

              <span className="text-[#5067A5] text-2xl">/mo</span>
            </div>

            <div className="flex flex-col gap-7 mb-16">
              {[
                "Up to 10 Member Seats",
                "Shared Token Pool",
                "Organization Analytics",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-4">
                  <div
                    className="
                    h-7 w-7
                    rounded-full
                    bg-[#4F46E5]
                    flex items-center justify-center
                  "
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>

                  <span className="text-[#18346E] text-xl">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              className="
                w-full
                h-16
                rounded-2xl
                bg-[#EEF0FA]
                text-[#4338CA]
                text-xl
                font-semibold
                hover:bg-[#E4E8FF]
              "
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscription;
