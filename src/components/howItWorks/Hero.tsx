const Hero = () => {
  return (
    <section className="w-full min-h-screen py-8 px-12 md-px-4 flex justify-center">
      {/* <div className="w-full flex flex-col md:flex-row justify-between  gap-16"> */}
      {/* Left Content */}
      <div className="w-full flex flex-col items-center justify-center gap-8 text-center">
        <span
          className="
            inline-block
            px-4 py-2
            rounded-full
            bg-[#D5E3FC]
            text-[#455367]
            text-sm
            font-semibold
            [word-spacing:6px]
          "
        >
          THE BARTER ECONOMY REIMAGINED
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
            Mastery is the <br />
            <p className="text-[#4338CA]">Universal Currency.</p>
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
          SkillSwap+ operates on a circular credit-based system. We've removed
          the barrier of money, replacing it with the value of your unique
          expertise. Teach what you love, learn what you need.
        </p>
      </div>
      {/* </div> */}
    </section>
  );
};

export default Hero;
