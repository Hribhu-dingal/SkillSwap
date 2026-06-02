"use client";

import { Search, Bell, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";

const Topbar = () => {

  const { user, logout } = useAuthStore();

const handleLogout = async()=>{
   try {
    await logout();
  } catch (error) {
    console.log("error",error)
  }
}

  return (
    <header className="w-full h-20 bg-white border-b px-8 flex items-center justify-between">
      {/* LEFT - SEARCH */}

      <div className="relative w-96">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
        />

        <Input
          placeholder="Search users, sessions, skills..."
          className="h-11 pl-11 rounded-full border-slate-200 shadow-sm focus-visible:ring-[#4338CA]"
        />
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-4">
        {/* NOTIFICATION */}

        <button
          className="relative h-11 w-11 rounded-full bg-slate-100 flex items-center justify-center transition-all duration-300 hover:bg-[#4338CA]/10 hover:text-[#4338CA]"
        >
          <Bell className="h-5 w-5" />

          <span
            className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full bg-red-500"
          />
        </button>

        {/* ADMIN PROFILE */}

        <button
          className="flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-300 hover:bg-slate-50"
        >
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.image || ""} alt={user?.name || "Admin"} />

            <AvatarFallback className="bg-[#4338CA] text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </AvatarFallback>
          </Avatar>

          <div className="text-left">
            <p className="font-semibold text-[#18346E]">
              {user?.name || "Admin"}
            </p>

            <span className="text-xs capitalize text-slate-500">
              {user?.role || "Admin"}
            </span>
          </div>
        </button>

        {/* LOGOUT */}

        <Button
          variant="outline"
          onClick={handleLogout}
          className=" h-11 rounded-xl  border-red-200 text-red-500  hover:bg-red-50 hover:text-red-600 "
        >
          <LogOut className="mr-2 h-4 w-4" />
        </Button>
      </div>
    </header>
  );
};

export default Topbar;
