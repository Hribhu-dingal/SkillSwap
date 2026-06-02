"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  MonitorPlay,
  BarChart3,
  GraduationCap,
  Settings,
  CircleHelp,
  Wrench,
  Layers3,
  ThumbsUp,
} from "lucide-react";

import { usePathname } from "next/navigation";

const menuItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin/dashboard",
  },

  {
    label: "User Management",
    icon: Users,
    href: "/admin/users",
  },

  {
    label: "Session Monitoring",
    icon: MonitorPlay,
    href: "/admin/sessions",
  },

  {
    label: "Skills",
    icon: Wrench,
    href: "/admin/skills",
  },

  {
    label: "Skill Categories",
    icon: Layers3,
    href: "/admin/skill-categories",
  },

  {
    label: "Reviews",
    icon: ThumbsUp,
    href: "/admin/reviews",
  },

  {
    label: "Reports",
    icon: BarChart3,
    href: "/admin/reports",
  },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-72 min-h-screen h-full bg-[#EEF0FA] px-6 py-4 flex flex-col justify-between">
      {/* TOP */}
      <div className="flex flex-col">
        {/* LOGO */}
        <div className="flex items-center gap-4 mb-4">
          <div className="h-14 w-14 rounded-xl bg-[#4338CA] flex items-center justify-center shadow-md">
            <GraduationCap className="text-white h-7 w-7" />
          </div>

          <div className="flex flex-col">
            <h2 className="text-[18px] font-bold text-[#18346E] leading-none">
              The Curator
            </h2>

            <span className="text-[11px] tracking-[4px] mt-2 text-[#7483B8] uppercase">
              Admin Console
            </span>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-white text-[#18346E] font-semibold shadow-sm border-x-4 border-[#18346E]"
                    : "text-[#5067A5] hover:bg-white hover:shadow-sm"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />

                <span className="text-[14px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col gap-8">
        <button className="w-full bg-[#4338CA] text-white font-semibold text-sm py-3 rounded-xl shadow-lg transition-all hover:scale-[1.02] hover:bg-[#372fb3]">
          Create Session
        </button>

        <div className="flex flex-col gap-4 pb-4">
          <Link
            href="/admin/settings"
            className="flex items-center gap-4 px-3 py-2 rounded-lg text-[#5067A5] transition-all duration-300 hover:bg-white hover:text-[#4338CA] hover:shadow-sm"
          >
            <Settings className="h-5 w-5" />

            <span className="text-md">Settings</span>
          </Link>

          <Link
            href="/admin/support"
            className="flex items-center gap-4 px-3 py-2 rounded-lg text-[#5067A5] transition-all duration-300 hover:bg-white hover:text-[#4338CA] hover:shadow-sm"
          >
            <CircleHelp className="h-5 w-5" />

            <span className="text-md">Support</span>
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
