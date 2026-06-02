"use client"
import { useEffect } from "react";
import { socket } from "@/lib/socket";
import { useAuthStore } from "@/store/useAuthStore";

export default function NotificationListener() {
  const { user } = useAuthStore();

  useEffect(() => {
    if (!user?._id) return;

    socket.emit("join-notification", user._id);

    return () => {
      socket.off("new-notification");
    };
  }, [user]);

  return null;
}