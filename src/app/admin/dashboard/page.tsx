"use client";

import {
  Users,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Megaphone,
  Bot,
  Rocket,
  Brain,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useDashboardAnalytics } from "@/hooks/admin/dashboardAnalytics";

export default function Dashboard() {
  const { data } = useDashboardAnalytics();

  const analytics = data?.analytics;

  const totalUsers = analytics?.totalUsers || 0;

  const totalSessions = analytics?.totalSessions || 0;

  const completedSessions = analytics?.completedSessions || 0;

  const totalReviews = analytics?.totalReviews || 0;

  const activeUsers = analytics?.activeUsers || 0;

  const popularSkills = analytics?.popularSkills || [];

  const completionRate =
    totalSessions > 0
      ? ((completedSessions / totalSessions) * 100).toFixed(1)
      : 0;

  return (
    <section className="w-full bg-[#F5F7FF] px-8 py-10">
      {/* Top */}

      <div className="mb-10 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-[#18346E]">
            Platform Pulse
          </h2>

          <p className="text-md text-[#5E6E9E]">
            Real-time overview of SkillSwap+ ecosystem performance.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />

          <span className="text-md font-semibold uppercase tracking-[2px] text-[#5067A5]">
            Live System Status: Optimal
          </span>
        </div>
      </div>

      {/* Main Layout */}

      <div className="items-start gap-8 flex">
        {/* LEFT */}

        <div className="flex w-60 flex-col gap-6">
          {/* CARD 1 */}

          <Card className="rounded-[28px] border-0 shadow-[0_10px_40px_rgba(67,56,202,0.12)] transition-all duration-300 hover:-translate-y-1">
            <CardContent className="flex flex-col gap-6 p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9E5FF]">
                  <BarChart3 className="h-7 w-7 text-[#4F46E5]" />
                </div>

                <div className="rounded-xl bg-[#EAFBF1] px-4 py-2 font-bold text-[#11A75C]">
                  +12.4%
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold uppercase tracking-[3px] text-[#5067A5]">
                  Completion Rate
                </p>

                <h3 className="text-4xl font-bold text-[#18346E]">
                  {completionRate}%
                </h3>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#E3E7FF]">
                <div
                  className="h-full bg-[#4F46E5]"
                  style={{
                    width: `${completionRate}%`,
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* CARD 2 */}

          <Card className="rounded-[28px] border-0 shadow-[0_10px_40px_rgba(67,56,202,0.12)] transition-all duration-300 hover:-translate-y-1">
            <CardContent className="flex flex-col gap-6 p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7EEFF]">
                  <Rocket className="h-7 w-7 text-[#64748B]" />
                </div>

                <div className="rounded-xl bg-[#EAFBF1] px-4 py-2 font-bold text-[#11A75C]">
                  +8.2%
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold uppercase tracking-[3px] text-[#5067A5]">
                  Total Sessions
                </p>

                <h3 className="text-4xl font-bold text-[#18346E]">
                  {totalSessions}
                </h3>
              </div>

              <div className="mt-2 flex h-20 items-end gap-2">
                <div className="h-8 w-10 rounded-sm bg-[#C8C4F2]" />
                <div className="h-12 w-10 rounded-sm bg-[#B8B3F0]" />
                <div className="h-10 w-10 rounded-sm bg-[#AAA5EE]" />
                <div className="h-14 w-10 rounded-sm bg-[#918AED]" />
                <div className="h-18 w-10 rounded-sm bg-[#4F46E5]" />
              </div>
            </CardContent>
          </Card>

          {/* CARD 3 */}

          <Card className="rounded-[28px] border-0 shadow-[0_10px_40px_rgba(67,56,202,0.12)] transition-all duration-300 hover:-translate-y-1">
            <CardContent className="flex flex-col gap-6 p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECEFFF]">
                  <Brain className="h-7 w-7 text-[#5E6E9E]" />
                </div>

                <div className="rounded-xl bg-[#FFF0F0] px-4 py-2 font-bold text-[#C74659]">
                  -2.1%
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm font-bold uppercase tracking-[3px] text-[#5067A5]">
                  Active Users
                </p>

                <h3 className="text-4xl font-bold text-[#18346E]">
                  {activeUsers}
                </h3>
              </div>

              <p className="italic text-[#5E6E9E]">
                Peak hours starting in 2h
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CENTER */}

        <Card className="flex-1 rounded-[32px] border-0 shadow-[0_20px_60px_rgba(67,56,202,0.18)]">
          <CardContent className="flex h-full flex-col p-10">
            {/* Header */}

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#18346E]">
                  User Base Evolution
                </h3>

                <p className="mt-3 text-lg text-[#5E6E9E]">
                  Growth trajectory over the last 30 days
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="secondary"
                  className="rounded-xl bg-[#EEF0FA] px-6 text-[#5067A5]"
                >
                  Weekly
                </Button>

                <Button className="rounded-xl bg-[#4F46E5] px-6 hover:bg-[#4338CA]">
                  Monthly
                </Button>
              </div>
            </div>

            {/* Fake Chart */}

            <div className="flex flex-1 flex-col justify-between py-10">
              <div className="border-t border-[#E5E9F7]" />
              <div className="border-t border-[#E5E9F7]" />
              <div className="border-t border-[#E5E9F7]" />
              <div className="border-t border-[#E5E9F7]" />
            </div>

            <div className="flex justify-around font-bold text-[#5067A5]">
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#E5E9F7] pt-8">
              <div className="flex items-center gap-10">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[2px] text-[#5067A5]">
                    Total Users
                  </p>

                  <h3 className="mt-2 text-4xl font-bold text-[#18346E]">
                    {totalUsers}
                  </h3>
                </div>

                <div className="h-14 w-px bg-[#D9E1F2]" />

                <div>
                  <p className="text-sm font-bold uppercase tracking-[2px] text-[#5067A5]">
                    Total Reviews
                  </p>

                  <h3 className="mt-2 text-4xl font-bold text-[#18346E]">
                    {totalReviews}
                  </h3>
                </div>
              </div>

              <button className="text-md flex items-center gap-2 font-bold text-[#4F46E5] transition-all hover:gap-3">
                Detailed Report
                <ArrowUpRight className="h-5 w-5" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* RIGHT */}

        <div className="flex w-65 flex-col gap-8">
          {/* Trending */}

          <Card className="rounded-[28px] border-0 bg-[#EEF0FA]">
            <CardContent className="p-8">
              <div className="mb-8 flex items-center gap-3">
                <TrendingUp className="text-[#4F46E5]" />

                <h3 className="text-2xl font-bold text-[#18346E]">
                  Trending Skills
                </h3>
              </div>

              <div className="flex flex-col gap-5">
                {popularSkills.length > 0 ? (
                  popularSkills.map((item: any) => (
                    <div
                      key={item._id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-xl bg-[#DCE8FF]" />

                        <span className="text-md font-semibold text-[#18346E]">
                          {item.name}
                        </span>
                      </div>

                      <div className="ml-1 rounded-xl bg-white px-4 py-2 font-bold text-[#5067A5]">
                        {item.count}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[#5E6E9E]">No skills available</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Activity */}

          <Card className="rounded-[28px] border-0 bg-[#EEF0FA]">
            <CardContent className="p-8">
              <h3 className="mb-10 text-2xl font-bold text-[#18346E]">
                Recent Activity
              </h3>

              <div className="flex flex-col gap-8">
                {[
                  {
                    icon: CheckCircle2,
                    title: "Completed Sessions",
                    desc: `${completedSessions} sessions completed`,
                    time: "Live",
                    color: "bg-[#4F46E5]",
                  },

                  {
                    icon: Users,
                    title: "Total Users",
                    desc: `${totalUsers} registered users`,
                    time: "Updated",
                    color: "bg-[#64748B]",
                  },

                  {
                    icon: AlertCircle,
                    title: "Active Users",
                    desc: `${activeUsers} active in last 24h`,
                    time: "Now",
                    color: "bg-[#64748B]",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${item.color}`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>

                      <div className="flex flex-col gap-2">
                        <h4 className="text-xl font-bold text-[#18346E]">
                          {item.title}
                        </h4>

                        <p className="text-[#5E6E9E]">{item.desc}</p>

                        <span className="font-semibold text-[#4F46E5]">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom */}

      <div className="mt-8 flex gap-8">
        {/* Sessions */}

        <Card className="flex-1 rounded-[36px] border-0 shadow-[0_20px_70px_rgba(79,70,229,0.18)]">
          <CardContent className="p-10">
            <div className="mb-10 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-[#18346E]">
                Platform Overview
              </h3>

              <button className="font-bold uppercase tracking-[2px] text-[#5067A5] transition-all hover:text-[#4F46E5]">
                View Insights
              </button>
            </div>

            <div className="grid grid-cols-4 border-b border-[#E5EAF7] pb-5 text-sm font-bold uppercase tracking-[2px] text-[#5067A5]">
              <span>Metric</span>
              <span>Value</span>
              <span>Status</span>
              <span>Category</span>
            </div>

            <div className="flex flex-col gap-10 pt-8">
              {[
                {
                  title: "Total Sessions",
                  value: totalSessions,
                  status: "Healthy",
                  category: "Sessions",
                },

                {
                  title: "Completed Sessions",
                  value: completedSessions,
                  status: "Excellent",
                  category: "Performance",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between"
                >
                  <div className="w-[30%]">
                    <h4 className="text-2xl font-bold text-[#18346E]">
                      {item.title}
                    </h4>
                  </div>

                  <div className="w-[22%] text-xl font-medium text-[#18346E]">
                    {item.value}
                  </div>

                  <div className="w-[28%]">
                    <div className="inline-flex rounded-full bg-[#EAF9F0] px-4 py-2">
                      <span className="font-bold text-[#11A75C]">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <div className="w-[20%] text-right text-xl font-medium text-[#18346E]">
                    {item.category}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}

        <Card className="relative w-90 overflow-hidden rounded-[36px] border-0 bg-linear-to-br from-[#4F46E5] to-[#4338CA] shadow-[0_25px_80px_rgba(79,70,229,0.5)]">
          <CardContent className="relative z-10 flex h-full flex-col justify-between p-10">
            <div>
              <p className="font-semibold uppercase tracking-[4px] text-white/70">
                Curator&apos;s Choice
              </p>

              <h3 className="mt-6 text-2xl font-bold leading-tight text-white">
                Most Popular Skill
              </h3>

              <p className="mt-8 text-lg leading-9 text-white/75">
                {popularSkills[0]?.name || "No popular skill yet"} has the
                highest engagement on the platform this week.
              </p>
            </div>

            <Button className="mt-1 h-16 rounded-2xl bg-white text-xl font-bold text-[#4F46E5] hover:bg-white/90">
              <Megaphone className="mr-2 h-5 w-5" />
              Promote Skill
            </Button>
          </CardContent>

          <Bot className="absolute -right-10 top-10 h-72 w-72 text-white/10" />
        </Card>
      </div>
    </section>
  );
}