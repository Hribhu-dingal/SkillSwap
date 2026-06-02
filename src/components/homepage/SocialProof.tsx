
import { Star } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

const SocialProof = () => {
  return (
          <section className="w-full bg-[#EEF0FA] py-14">
        <div className="w-full mx-auto px-12 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-6">
            {/* Stacked Avatars */}
            <div className="flex items-center">
              <Avatar className="h-11 w-11 border-2 border-white -mr-2 z-30">
                <AvatarImage src="/user/avatar1.png" />
                <AvatarFallback>U1</AvatarFallback>
              </Avatar>

              <Avatar className="h-11 w-11 border-2 border-white -mr-2 z-20">
                <AvatarImage src="/user/avatar2.jpg" />
                <AvatarFallback>U2</AvatarFallback>
              </Avatar>

              <Avatar className="h-11 w-11 border-2 border-white -mr-2 z-10">
                <AvatarImage src="/user/avatar3.webp" />
                <AvatarFallback>U3</AvatarFallback>
              </Avatar>

              {/* +50k badge */}
              <div
                className="
              h-11 px-4
              rounded-xl
              bg-[#4338CA]
              text-white
              text-sm font-semibold
              flex items-center justify-center
              shadow-md
            "
              >
                +50k
              </div>
            </div>

            <p className="text-[20px] font-semibold text-[#18346E]">
              Trusted by 50,000+ Lifelong Learners
            </p>
          </div>

          {/* Right Rating Card */}
          <div
            className="
          bg-white
          rounded-2xl
          shadow-sm
          px-7 py-3
          flex items-center gap-5
        "
          >
            <div className="flex items-center gap-1 text-[#F4B400]">
              <Star className="fill-current h-5 w-5" />
              <Star className="fill-current h-5 w-5" />
              <Star className="fill-current h-5 w-5" />
              <Star className="fill-current h-5 w-5" />
              <Star className="fill-current h-5 w-5" />
            </div>

            <span className="text-2xl font-bold text-[#18346E]">4.9/5</span>

            <span className="text-slate-300 text-2xl">|</span>

            <span className="text-lg text-[#4B5F9E]">
              Community Trust Score
            </span>
          </div>
        </div>
      </section>
  )
}

export default SocialProof