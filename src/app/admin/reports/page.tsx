"use client";

import {
  Users,
  CalendarDays,
  CheckCircle2,
  Star,
  Activity,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardAnalytics } from "@/hooks/admin/dashboardAnalytics";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

export default function AdminDashboardPage() {
  const { data, isLoading } = useDashboardAnalytics();
  // console.log("data",data);

  const analytics = data?.analytics;

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex flex-wrap gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="min-w-62.5 flex-1 rounded-3xl border bg-white p-6 shadow-sm"
            >
              <Skeleton className="h-10 w-10 rounded-2xl" />

              <Skeleton className="mt-4 h-4 w-28" />

              <Skeleton className="mt-3 h-8 w-20" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Users",
      value: analytics?.totalUsers || 0,
      icon: Users,
      bg: "bg-blue-100",
      text: "text-blue-600",
    },

    {
      title: "Total Sessions",
      value: analytics?.totalSessions || 0,
      icon: CalendarDays,
      bg: "bg-purple-100",
      text: "text-purple-600",
    },

    {
      title: "Completed Sessions",
      value: analytics?.completedSessions || 0,
      icon: CheckCircle2,
      bg: "bg-green-100",
      text: "text-green-600",
    },

    {
      title: "Total Reviews",
      value: analytics?.totalReviews || 0,
      icon: Star,
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },

    {
      title: "Active Users",
      value: analytics?.activeUsers || 0,
      icon: Activity,
      bg: "bg-pink-100",
      text: "text-pink-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* HEADER */}

        <div>
          <h1 className="text-3xl font-bold text-[#4338CA]">Admin Dashboard</h1>

          <p className="text-muted-foreground">
            Overview of platform analytics
          </p>
        </div>

        {/* STATS */}

        <div className="flex flex-wrap gap-6">
          {stats.map((item) => (
            <Card
              key={item.title}
              className="min-w-62.5 flex-1 rounded-3xl border-0 shadow-lg"
            >
              <CardContent className="p-6">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
                >
                  <item.icon className={`h-7 w-7 ${item.text}`} />
                </div>

                <p className="mt-5 text-sm text-muted-foreground">
                  {item.title}
                </p>

                <h2 className="mt-2 text-4xl font-bold">{item.value}</h2>
              </CardContent>
            </Card>
          ))}
        </div>


        {/* CHARTS SECTION */}

        <div className="flex flex-col gap-6 xl:flex-row">
          {/* SESSION STATUS CHART */}

          <Card className="flex-1 rounded-3xl border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Session Status</h2>

                <p className="text-muted-foreground">
                  Overview of booking statuses
                </p>
              </div>

              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={[
                      {
                        name: "Completed",
                        value: analytics?.completedSessions || 0,
                      },

                      {
                        name: "Pending",
                        value: analytics?.pendingSessions || 0,
                      },

                      {
                        name: "Cancelled",
                        value: analytics?.cancelledSessions || 0,
                      },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    <Cell fill="#4338CA" />

                    <Cell fill="#FACC15" />

                    <Cell fill="#EF4444" />
                  </Pie>

                  <Tooltip />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* USERS & REVIEWS CHART */}

          <Card className="flex-1 rounded-3xl border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Platform Growth</h2>

                <p className="text-muted-foreground">
                  Users, reviews and sessions
                </p>
              </div>

              <ResponsiveContainer width="100%" height={320}>
                <BarChart
                  data={[
                    {
                      name: "Users",
                      value: analytics?.totalUsers || 0,
                    },

                    {
                      name: "Sessions",
                      value: analytics?.totalSessions || 0,
                    },

                    {
                      name: "Reviews",
                      value: analytics?.totalReviews || 0,
                    },

                    {
                      name: "Active",
                      value: analytics?.activeUsers || 0,
                    },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#4338CA" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* POPULAR SKILLS */}

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardContent className="p-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-2xl bg-indigo-100 p-3">
                <TrendingUp className="h-6 w-6 text-indigo-600" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Popular Skills</h2>

                <p className="text-muted-foreground">
                  Most booked skills on the platform
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {analytics?.popularSkills?.length > 0 ? (
                analytics.popularSkills.map((skill: any, index: number) => (
                  <div
                    key={skill._id}
                    className="flex items-center justify-between rounded-2xl border p-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4338CA] text-lg font-bold text-white">
                        {index + 1}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold">
                          Skill: {skill.name}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          Total Bookings
                        </p>
                      </div>
                    </div>

                    <div className="text-2xl font-bold text-[#4338CA]">
                      {skill.count}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed">
                  <p className="text-muted-foreground">
                    No analytics available
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
