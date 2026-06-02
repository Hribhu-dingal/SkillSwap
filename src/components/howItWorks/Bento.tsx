import {
  ArrowBigRight,
  BookOpen,
  Code2,
  GraduationCap,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Image from "next/image";

const Bento = () => {
  return (
    <section className="w-full bg-[#e4e7fe] py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
        {/* Top Section */}
        <div className="flex gap-6">
          {/* Left Card */}
          <div
            className="
              flex-1
              bg-[#f3f4fd]
              rounded-[34px]
              p-10
              flex flex-col
              justify-between
              w-[70%]
              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            <div>
              <GraduationCap className="h-8 w-8 text-[#4338CA] mb-8" />

              <h2 className="text-5xl font-bold text-[#18346E] mb-5">
                How to Earn Credits
              </h2>

              <p className="text-slate-500 leading-8 text-lg max-w-xl mb-10">
                Your knowledge has measurable value. Every hour you spend
                teaching earns you 1 Skill Credit (SC) to use anywhere in the
                network.
              </p>
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-8">
              {[
                {
                  num: "1",
                  title: "List Your Expertise",
                  desc: "Create a “Curator Profile” showcasing skills from Coding to Carpentry.",
                },
                {
                  num: "2",
                  title: "Accept Swap Requests",
                  desc: "Connect with learners who need your specific mastery via our secure messenger.",
                },
                {
                  num: "3",
                  title: "Host Your Session",
                  desc: "Teach via video or in-person. Once the session ends, credits are instantly deposited.",
                },
              ].map((item) => (
                <div key={item.num} className="flex gap-5">
                  <div
                    className="
                    h-10 w-10
                    rounded-xl
                    bg-[#4338CA]
                    text-white
                    flex items-center justify-center
                    font-semibold
                    shrink-0
                  "
                  >
                    {item.num}
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#18346E] mb-1">
                      {item.title}
                    </h3>

                    <p className="text-slate-500 leading-7">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Card */}
          <div
            className="
                w-105
                h-155
                rounded-[34px]
                overflow-hidden
                relative
                transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            <Image
              src="/user/BentoImg.png"
              alt="Laptop"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex gap-6">
          {/* Spend Credits */}
          <div
            className="
              w-[42%]
              bg-[#EEF0FA]
              rounded-[34px]
              p-10
              flex flex-col justify-between

              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-xl
            "
          >
            <div>
              <BookOpen className="h-8 w-8 text-[#5B667E] mb-8" />

              <h2 className="text-5xl font-bold text-[#18346E] mb-5">
                Spend Credits
              </h2>

              <p className="text-slate-500 text-lg leading-8 max-w-md mb-12">
                Access the world's most diverse curriculum. No tuition, just
                trade.
              </p>
            </div>

            {/* Balance Card */}
            <div
              className="
              bg-white
              rounded-2xl
              p-6
              shadow-sm
              flex flex-col gap-4
            "
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  Current Balance
                </span>

                <span className="text-[#4338CA] font-bold text-lg">
                  12.5 SC
                </span>
              </div>

              <div
                className="
                bg-[#F5F6FD]
                rounded-xl
                px-4 py-3
                flex items-center justify-between
              "
              >
                <div className="flex items-center gap-3">
                  <Wallet className="h-4 w-4 text-[#4338CA]" />

                  <span className="font-medium text-[#18346E]">
                    Oil Painting 101
                  </span>
                </div>

                <span className="text-red-500 font-semibold">-2.0 SC</span>
              </div>

              <div
                className="
                bg-[#F5F6FD]
                rounded-xl
                px-4 py-3
                flex items-center justify-between
              "
              >
                <div className="flex items-center gap-3">
                  <Code2 className="h-4 w-4 text-[#4338CA]" />

                  <span className="font-medium text-[#18346E]">
                    React Hooks
                  </span>
                </div>

                <span className="text-red-500 font-semibold">-1.5 SC</span>
              </div>
            </div>
          </div>

          {/* Honor System */}
          <div
            className="
              flex-1
              bg-[#17357A]
              rounded-[34px]
              p-10
              relative overflow-hidden

              transition-all duration-300
              hover:-translate-y-2
              hover:shadow-2xl
            "
          >
            {/* Decorative Bars */}
            <div
              className="
              absolute
              top-12 right-10
              flex flex-col gap-4 opacity-10
            "
            >
              <div className="h-5 w-20 bg-white rounded-full rotate-45" />
              <div className="h-5 w-20 bg-white rounded-full rotate-45" />
              <div className="h-5 w-20 bg-white rounded-full rotate-45" />
            </div>

            <ShieldCheck className="h-8 w-8 text-white mb-8" />

            <h2 className="text-5xl font-bold text-white mb-6">
              The Honor System
            </h2>

            <p className="text-blue-100 text-lg leading-8 max-w-2xl mb-14">
              SkillSwap+ thrives on radical transparency and mutual respect. Our
              verification engine ensures every swap is high-quality.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-y-10">
              <div className="w-1/2 pr-10">
                <h3 className="text-white font-semibold text-xl mb-3">
                  Proof of Skill
                </h3>

                <p className="text-blue-100 leading-7">
                  Curators upload portfolios or certifications which are
                  peer-reviewed before they can teach.
                </p>
              </div>

              <div className="w-1/2">
                <h3 className="text-white font-semibold text-xl mb-3">
                  The Double-Vibe Check
                </h3>

                <p className="text-blue-100 leading-7">
                  Both teacher and learner rate the session. High ratings unlock
                  “Master Curator” status.
                </p>
              </div>

              <div className="w-1/2 pr-10">
                <h3 className="text-white font-semibold text-xl mb-3">
                  Escrow Protection
                </h3>

                <p className="text-blue-100 leading-7">
                  Credits are held in a secure digital vault until both parties
                  confirm session completion.
                </p>
              </div>

              <div className="w-1/2">
                <h3 className="text-white font-semibold text-xl mb-3">
                  Resolution Guild
                </h3>

                <p className="text-blue-100 leading-7">
                  In the rare case of a dispute, our community elders provide
                  fair mediation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bento;
