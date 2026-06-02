"use client";

import { Badge } from "@/components/ui/badge";

interface BookingStatusBadgeProps {
  status: string;
}

export default function BookingStatusBadge({
  status,
}: BookingStatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";

      case "confirmed":
        return "bg-blue-100 text-blue-700 hover:bg-blue-100";

      case "ongoing":
        return "bg-green-100 text-green-700 hover:bg-green-100";

      case "completed":
        return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100";

      case "cancelled":
        return "bg-red-100 text-red-700 hover:bg-red-100";

      case "rescheduled":
        return "bg-violet-100 text-violet-700 hover:bg-violet-100";

      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  return (
    <Badge
      className={`rounded-full px-4 py-1 capitalize ${getStatusStyles()}`}
    >
      {status}
    </Badge>
  );
}