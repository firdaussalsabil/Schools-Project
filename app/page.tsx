"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";

export default function Home() {
  const router = useRouter();
  const { user, profile, isInitialized, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    switch (profile?.role) {
      case "TEACHER":
        router.replace("/teacher/dashboard");
        break;
      case "STUDENT":
        router.replace("/student/dashboard");
        break;
      case "ADMIN":
        router.replace("/admin/users");
        break;
      default:
        router.replace("/login");
    }
  }, [isInitialized, isLoading, user, profile, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
    </div>
  );
}
