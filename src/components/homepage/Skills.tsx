import { Code2, Globe, Pencil, TrendingUp } from 'lucide-react';
import React from 'react'

const skillsCard = [
  {
    icon: Code2,
    title: "Coding",
    desc: "React, Python, AWS, Data Science & more.",
  },
  {
    icon: Pencil,
    title: "Design",
    desc: "UI/UX, Typography, Motion Graphics.",
  },
  {
    icon: TrendingUp,
    title: "Marketing",
    desc: "SEO, Content Strategy, Paid Growth.",
  },
  {
    icon: Globe,
    title: "Languages",
    desc: "Japanese, Spanish, Arabic, Mandarin.",
  },
];

const Skills = () => {
  return (
          <section className="w-full bg-[#EEF0FA] py-14">
        <div className="w-full mx-auto px-6 flex flex-col">
          {/* Heading */}
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-5xl font-bold text-[#18346E] mb-4">
              Explore our Ecosystem
            </h2>

            <p className="text-slate-500 text-lg">
              From technical mastery to creative arts, find the mentor you've
              been looking for.
            </p>
          </div>

          {/* Skill Cards */}
          <div className="flex gap-6 mb-28">
            {skillsCard.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                  flex-1
                  bg-white
                  rounded-3xl
                  p-8
                  shadow-sm
                  flex flex-col gap-6

                  transition-all duration-300
                  hover:-translate-y-3
                  hover:shadow-xl
                  hover:scale-[1.02]
                  hover:bg-[#ffffff]
                  group
                  cursor-pointer
                "
                >
                  <div
                    className="
                  h-14 w-14
                  rounded-xl
                  bg-[#EEF0FF]
                  flex items-center justify-center
                "
                  >
                    <Icon
                      className="
                    h-6 w-6 text-[#4338CA]
                    transition-transform duration-300
                    group-hover:rotate-12
                  "
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-[#18346E] mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-500 leading-7">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
  )
}

export default Skills