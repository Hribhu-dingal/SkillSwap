import { CheckCircle2, Clock3, GraduationCap, RefreshCcw } from 'lucide-react'
import React from 'react'

const TimeCurrency = () => {
  return (
          <section className="w-full bg-[#F6F7FD] py-24">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between gap-16">
          {/* Left content */}
          <div className="flex-1 flex flex-col gap-5">
            {/* Top row */}
            <div className="flex gap-5">
              {/* Card 1 */}
              <div
                className="
                flex-1
                bg-[#EEF0FA]
                rounded-3xl
                py-12
                flex flex-col items-center justify-center
                shadow-sm
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-xl
                hover:scale-[1.02]
                cursor-pointer
              "
              >
                <Clock3 className="h-9 w-9 text-[#4F46E5] mb-5" />

                <p className="text-lg font-medium text-[#18346E]">
                  1 Hour Taught
                </p>
              </div>

              {/* Card 2 Highlighted */}
              <div
                className="
                flex-1
                bg-[#4338CA]
                rounded-3xl
                py-12
                flex flex-col items-center justify-center
                shadow-md
                transition-all duration-300
                hover:-translate-y-2
                hover:shadow-xl
                hover:scale-[1.02]
                cursor-pointer
              "
              >
                <RefreshCcw className="h-9 w-9 text-white mb-5" />

                <p className="text-lg font-medium text-white">
                  1 Credit Earned
                </p>
              </div>
            </div>

            {/* Bottom Wide Card */}
            <div
              className="
              bg-[#DDE4FB]
              rounded-3xl
              py-12
              flex flex-col items-center justify-center
              shadow-sm
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
              hover:scale-[1.02]
              cursor-pointer
            "
            >
              <GraduationCap className="h-9 w-9 text-[#4F46E5] mb-5" />

              <p className="text-xl font-medium text-[#18346E]">
                1 Credit = 1 Hour Learning Any Skill
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 max-w-xl">
            <h2
              className="
            text-6xl
            font-bold
            leading-tight
            text-[#18346E]
            mb-8
          "
            >
              Where Time is the{" "}
              <span className="text-[#4338CA]">Only Currency</span>
            </h2>

            <p
              className="
            text-lg
            leading-9
            text-slate-600
            mb-10
          "
            >
              We've removed the financial barriers to education. SkillSwap+
              operates on a simple, fair, credit-based system. When you teach
              someone for an hour, you earn a credit. You can redeem that credit
              to learn anything from anyone else in the community.
            </p>

            {/* Bullet Features */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <CheckCircle2 className="h-6 w-6 text-[#4338CA]" />
                <span className="text-lg text-[#18346E]">
                  No hidden fees or subscriptions
                </span>
              </div>

              <div className="flex items-center gap-4">
                <CheckCircle2 className="h-6 w-6 text-[#4338CA]" />
                <span className="text-lg text-[#18346E]">
                  Equal value for all skills
                </span>
              </div>

              <div className="flex items-center gap-4">
                <CheckCircle2 className="h-6 w-6 text-[#4338CA]" />
                <span className="text-lg text-[#18346E]">
                  Global network of experts
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default TimeCurrency