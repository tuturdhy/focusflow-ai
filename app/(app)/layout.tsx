"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("focusflow_auth_token");
    if (!token) {
      router.push("/auth/login");
    }
  }, [router]);

  return <>{children}</>;
}