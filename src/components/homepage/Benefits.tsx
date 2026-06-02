import React from 'react'
import { Button } from '../ui/button';

const benefitCard = [
  {
    num: "1",
    title: "Earn as You Teach",
    desc: "Turn your years of experience into credits. Every lesson you give builds your bank for future learning goals.",
  },
  {
    num: "2",
    title: "Redeem for Skills",
    desc: "Browse thousands of available mentors. Use your earned credits to book 1-on-1 sessions.",
  },
  {
    num: "3",
    title: "Skill Verification",
    desc: "Our peer-review system and portfolio verification ensure you are learning from real experts.",
  },
];

const Benefits = () => {
  return (
          <section className="w-full bg-[#F6F7FD] py-24 ">
        <div className="w-full mx-auto px-12 flex flex-col">
          {/* Benefits */}
          <div className="flex justify-between gap-12 mb-28">
            {benefitCard.map((step) => (
              <div key={step.num} className="flex-1 flex flex-col">
                <div
                  className="
                h-10 w-10
                rounded-xl
                bg-[#4338CA]
                text-white
                flex items-center justify-center
                font-semibold
                mb-8
              "
                >
                  {step.num}
                </div>

                <h3 className="text-3xl font-semibold text-[#18346E] mb-5">
                  {step.title}
                </h3>

                <p className="text-slate-500 leading-8">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div
            className="
          rounded-[34px]
          bg-linear-to-r
          from-[#4338CA]
          to-[#4F46E5]
          py-24
          flex flex-col items-center text-center
          shadow-2xl
        "
          >
            <h2 className="text-6xl font-bold text-white mb-6">
              Ready to unlock your potential?
            </h2>

            <p className="text-indigo-100 text-lg max-w-2xl mb-10 leading-8">
              Join the world's most collaborative community and start bartering
              your way to mastery today.
            </p>

            <div className="flex gap-5">
              <Button
                className="
                bg-white
                text-[#4338CA]
                hover:bg-[#4338CA]
                hover:border-[white]
                hover:text-white
                px-8
                rounded-xl
                h-12
              "
              >
                Join the Community
              </Button>

              <Button
                variant="outline"
                className="
                border-white
                bg-[#4338CA]
                text-white
                hover:bg-white
                hover:text-[#4338CA]
                px-8
                rounded-xl
                h-12
              "
              >
                Browse Experts
              </Button>
            </div>
          </div>

        </div>
      </section>
  )
}

export default Benefits