"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/store/useAuthStore";
import { Bell, Trash2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  useNotifications,
  useMarkNotificationRead,
  useDeleteNotification,
} from "@/hooks/user/useNotification";
import { useEffect, useState } from "react";
import { socket } from "@/lib/socket";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "How it Works", href: "/how-it-works" },
  { name: "Community", href: "/community" },
  { name: "Success Stories", href: "/stories" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const loading = useAuthStore((state) => state.loading);

  const { data } = useNotifications();
  const [liveNotifications, setLiveNotifications] = useState<any[]>([]);

  const notifications = [...liveNotifications, ...(data?.notifications || [])];

  const unreadCount = notifications.filter((item: any) => !item.isRead).length;

  const { mutate: markRead } = useMarkNotificationRead();

  const { mutate: deleteNotification } = useDeleteNotification();

  useEffect(() => {
    if (!user?._id) return;

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("join-notification", user._id);

    const handleNotification = (notification: any) => {
      console.log("NEW NOTIFICATION:", notification);
      setLiveNotifications((prev) => {
        const exists = prev.some((item) => item._id === notification._id);

        if (exists) return prev;

        return [notification, ...prev];
      });
    };

    socket.on("new-notification", handleNotification);

    return () => {
      socket.off("new-notification", handleNotification);
    };
  }, [user?._id]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-8">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold  text-[#4338CA]">
          SkillSwap+
        </Link>

        {/* Desktop Nav */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-6">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <NavigationMenuItem key={link.name}>
                  <Link
                    href={link.href}
                    className={`relative text-md font-medium hover:text-[#4338CA] transition-colors after:absolute after:left-1/2 after:-translate-x-1/2 after:-bottom-1 after:h-0.5 after:w-0 after:bg-[#4338CA] after:transition-all after:duration-300 hover:after:w-full  ${
                      active
                        ? "text-[#4338CA] after:w-full"
                        : "text-gray-700 hover:text-[#4338CA] after:w-0 hover:after:w-full"
                    }`}
                  >
                    {link.name}
                  </Link>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          {loading ? null : !user ? (
            <>
              <Button
                asChild
                variant="ghost"
                className="border border-transparent text-[#4338CA] rounded transition-all duration-300 text-md hover:border-[#4338CA] hover:text-[#4338CA]"
              >
                <Link href="/login">Login</Link>
              </Button>

              <Button
                className="font-semibold bg-[#4338CA] transition-all duration-300 hover:bg-[#3730A3] hover:scale-102 hover:shadow-lg"
                size={"lg"}
              >
                Get Started
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-8">
              {/* NOTIFICATION BELL */}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative flex h-10 w-10 items-center justify-center cursor-pointer">
                    <Bell className="h-6 w-6 text-[#4338CA]" />

                    {unreadCount > 0 && (
                      <span className="absolute -translate-y-1/2 translate-x-1/2 top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-96 p-0">
                  <div className="border-b p-4">
                    <h3 className="font-semibold">Notifications</h3>
                  </div>

                  <ScrollArea className="h-80">
                    {notifications.length > 0 ? (
                      notifications
                        .filter(
                          (notification, index, self) =>
                            index ===
                            self.findIndex(
                              (item) => item._id === notification._id,
                            ),
                        )
                        .map((notification: any) => (
                          <div
                            key={notification._id}
                            onClick={() => {
                              if (!notification.isRead) {
                                markRead(notification._id);
                              }
                            }}
                            className={`
                              border-b p-4 cursor-pointer hover:bg-muted/50
                              ${!notification.isRead ? "bg-indigo-50" : ""}
                            `}
                          >
                            <div className="flex items-start justify-between">
                              <h4 className="font-medium">
                                {notification.title}
                              </h4>

                              <div className="flex items-center gap-2">
                                {!notification.isRead && (
                                  <span className="h-2 w-2 rounded-full bg-indigo-600" />
                                )}

                                <Trash2
                                  className="h-4 w-4 text-red-500 cursor-pointer"
                                  onClick={(e) => {
                                    e.stopPropagation();

                                    deleteNotification(notification._id);
                                  }}
                                />
                              </div>
                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                              {notification.message}
                            </p>

                            <span className="mt-2 block text-xs text-muted-foreground">
                              {new Date(
                                notification.createdAt,
                              ).toLocaleString()}
                            </span>
                          </div>
                        ))
                    ) : (
                      <div className="p-8 text-center text-muted-foreground">
                        No notifications
                      </div>
                    )}
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* USER AVATAR */}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src={user?.image} alt={user?.name} />

                    <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => router.push("/profile")}>
                    Profile
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                    Dashboard
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => router.push("/booking")}>
                    Booking
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer text-red-500 focus:text-red-500"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button size="icon" variant="ghost">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-72">
            <div className="mt-8 flex flex-col gap-6 px-20">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-center hover:bg-[#4338CA] hover:text-white rounded-lg transition-all duration-300 py-1"
                >
                  {link.name}
                </Link>
              ))}

              <Button
                asChild
                variant="ghost"
                className="border border-transparent text-[#4338CA] rounded transition-all duration-300 text-md hover:border-[#4338CA] hover:text-[#4338CA] mx-10"
              >
                <Link href="/login">Login</Link>
              </Button>

              <Button className="font-semibold bg-[#4338CA] transition-all duration-300 hover:bg-[#3730A3] hover:scale-102 hover:shadow-lg mx-10">
                Get Started
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
