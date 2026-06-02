"use client";

import { useEffect, useRef } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { getCookie } from "cookies-next";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const fetchProfile = useAuthStore(
    (state) => state.fetchProfile
  );

  const initialized = useRef(false);

  useEffect(() => {

    if (initialized.current) return;

    initialized.current = true;

    const token = getCookie("accessToken");

    if (token) {
      fetchProfile();
    }

  }, [fetchProfile]);

  return <>{children}</>;
}