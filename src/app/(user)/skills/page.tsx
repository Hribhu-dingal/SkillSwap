"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Star } from "lucide-react";
import { useSkillsUser } from "@/hooks/user/useSkill";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Skills = () => {
  const { data, isLoading } = useSkillsUser();

  const skills = data?.skills || [];

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(skills.map((skill: any) => skill.category?.name || "Other")),
  ];

  const filteredSkills = skills.filter((skill: any) => {
    const matchesSearch = skill.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All"
        ? true
        : skill?.category?.name === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  console.log("skills", filteredSkills);

  return (
    <>
      {/* HERO */}
      <section className="w-full px-4 py-24">
        <div className="mx-auto flex max-w-7xl  flex-col items-center text-center">
          <h1 className="max-w-6xl text-5xl font-bold leading-tight text-[#18346E] md:text-7xl">
            Master any skill through{" "}
            <span className="text-[#4F46E5]">Value Exchange</span>
          </h1>

          <p className="mt-8 max-w-4xl text-lg leading-9 text-[#5067A5] md:text-2xl">
            Connect with creators worldwide. Swap your expertise for theirs.
          </p>

          {/* SEARCH */}
          <div className="mt-14 flex w-full max-w-4xl items-center rounded-[28px] border border-white/60 bg-white p-3 shadow-[0_25px_80px_rgba(67,56,202,0.12)]">
            <div className="flex flex-1 items-center gap-4 px-4">
              <Search className="h-6 w-6 text-[#4F46E5]" />

              <input
                type="text"
                placeholder="Search skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-lg text-[#18346E] outline-none placeholder:text-[#7B88B6]"
              />
            </div>

            <Button className="h-14 rounded-2xl bg-[#4F46E5] px-8 text-lg font-semibold text-white hover:bg-[#4338CA]">
              Search
            </Button>
          </div>

          {/* TRENDING */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <span className="text-lg font-medium text-[#5067A5]">
              Trending:
            </span>

            {["React", "UI Design", "Node.js", "Python"].map((item) => (
              <button
                key={item}
                onClick={() => setSearch(item)}
                className="rounded-2xl bg-[#E8EBFF] px-6 py-3 text-base font-medium text-[#4F46E5] transition-all duration-300 hover:bg-[#4F46E5] hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-4 py-20 bg-[#e4e7fe]">
        <div className="mx-auto  flex w-full gap-8 rounded-[40px] p-8">
          {/* SIDEBAR */}
          <div className="w-60 shrink-0 ">
            <div className="sticky top-24 rounded-[28px] bg-white p-6 shadow-[0_20px_80px_rgba(67,56,202,0.08)]">
              <h3 className="mb-6 text-2xl font-bold text-[#18346E]">
                Categories
              </h3>

              <div className="flex flex-col gap-3">
                {categories.map((category: any) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-2xl px-4 py-3 text-left text-[15px] font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-[#4F46E5] text-white shadow-lg"
                        : "bg-[#F5F7FF] text-[#5067A5] hover:bg-[#E8EBFF]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="min-w-0 flex-1">
            {/* HEADER */}
            <div className="mb-10 flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-bold text-[#18346E]">
                  Explore Skills
                </h2>

                <p className="mt-2 text-lg text-[#5067A5]">
                  Discover amazing skills from creators around the world.
                </p>
              </div>

              <div className="rounded-2xl bg-[#E8EBFF] px-5 py-3 text-sm font-bold tracking-wide text-[#4F46E5]">
                {filteredSkills.length} SKILLS FOUND
              </div>
            </div>

            {/* LOADING */}
            {isLoading ? (
              <div className="flex items-center justify-center py-32">
                <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#4F46E5] border-t-transparent" />
              </div>
            ) : filteredSkills.length === 0 ? (
              <div className="flex h-80 items-center justify-center rounded-[30px] bg-white shadow-xl">
                <p className="text-2xl font-medium text-[#5067A5]">
                  No skills found.
                </p>
              </div>
            ) : (
              /* CARDS */
              <div className="flex flex-wrap items-stretch gap-6 bg-amber-400 ">
                {filteredSkills.map((skill: any, index: number) => (
                  <motion.div
                    key={skill._id}
                    initial={{
                      opacity: 0,
                      y: 80,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="
                    w-full
                    sm:w-[48%]
                    xl:w-[31.8%]
                    grow-0
                    "
                  >
                    <Card
                      className="
                      group
                      flex
                      h-full
                      flex-col
                      overflow-hidden
                      rounded-[32px]
                      border-0
                      bg-white
                      shadow-[0_20px_80px_rgba(67,56,202,0.08)]
                      transition-all
                      duration-300
                      hover:-translate-y-3
                      hover:shadow-[0_30px_100px_rgba(67,56,202,0.16)]
                    "
                    >
                      {/* IMAGE */}
                      <div className="relative w-full overflow-hidden  bg-[#EEF0FA]">
                       {/* Category Badge */}
                        <span
                          className="
                            absolute
                            top- 20
                            left-5
                            z-1
                            mt-16
                            rounded-full
                            bg-white
                            px-4
                            py-2
                            text-sm
                            font-bold
                            text-[#18346E]
                            shadow-xl
                            backdrop-blur-md
                          "
                        >
                          {skill.category?.name || "General"}
                        </span>
                        {/* Image */}
                        {skill.image ? (
                          <img
                            src={skill.image}
                            alt={skill.name}
                            className=" w-full object-cover "
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-[#4F46E5]">
                            {skill.name?.charAt(0)}
                          </div>
                        )}

                        {/* Gradient */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

                        
                      </div>

                      {/* BODY */}
                      <CardContent className="flex flex-1 flex-col gap-5 p-6">
                        {/* TOP */}
                        <div className="flex flex-1 flex-col">
                          <h3 className="text-2xl font-bold leading-tight text-[#18346E] transition-colors duration-300 group-hover:text-[#4F46E5]">
                            {skill.name}
                          </h3>

                          {/* <p className="mt-3 line-clamp-3 text-[16px] leading-7 text-[#5067A5]">
                            {skill.description || "No description available."}
                          </p> */}
                        </div>

                        <div className="h-px bg-[#E5EAF7]" />

                        {/* INFO */}
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-[#7B88B6]">Level</p>

                            <h4 className="mt-1 text-lg font-semibold text-[#18346E]">
                              {skill.level}
                            </h4>
                          </div>

                          <div className="flex items-center gap-2 rounded-full bg-[#FFF7E6] px-4 py-2">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

                            <span className="font-semibold text-[#18346E]">
                              {skill.popularityScore || 4.8}
                            </span>
                          </div>
                        </div>

                        {/* BUTTON */}
                        <Link href={`/skills/${skill._id}`}>
                          <Button
                            className="
                            w-full
                          mt-auto
                          h-12
                          rounded-2xl
                          bg-[#EEF0FA]
                          text-base
                          font-semibold
                          text-[#4F46E5]
                          transition-all
                          duration-300
                          hover:bg-[#4F46E5]
                          hover:text-white
                        "
                          >
                            Explore Skill
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;
