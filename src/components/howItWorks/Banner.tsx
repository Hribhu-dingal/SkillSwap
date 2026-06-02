import React from "react";
import { Button } from "../ui/button";

const Banner = () => {
  return (
    <section className="px-12 py-24">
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
          Ready to join the intellectual
          <br />
          renaissance?
        </h2>

        <p className="text-indigo-100 text-lg max-w-2xl mb-10 leading-8">
          Sign up today and get 2.0 Skill Credits for free to start your first
          learning
          <br />
          journey.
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
    </section>
  );
};

export default Banner;
