

const Hero = () => {
  return (
          <section className="w-full  py-20 px-12 md-px-4 flex justify-center">
        <div className="w-full flex flex-col items-center justify-center gap-8 text-center">
          <div className="space-y-2">
            <h1
              className="
              text-5xl md:text-7xl
              font-bold
              leading-tight
              text-[#113069]
            "
            >
              Transparent <span className="text-[#4338CA]">Token Economy.</span>
            </h1>
          </div>

          <p
            className="
            text-md
            leading-8
            text-[#445D99]
            max-w-xl
          "
          >
            SkillSwap+ operates on a fair-exchange barter system. Your time is
            your currency. No hidden fees, just pure human potential.
          </p>
        </div>
      </section>
  )
}

export default Hero