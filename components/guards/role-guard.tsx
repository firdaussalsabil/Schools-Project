"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: Array<"TEACHER" | "STUDENT" | "ADMIN">;
}

export function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const router = useRouter();
  const { profile, isLoading, isInitialized } = useAuthStore();

  useEffect(() => {
    if (isInitialized && !isLoading && profile && !allowedRoles.includes(profile.role)) {
      router.replace("/login");
    }
  }, [isInitialized, isLoading, profile, allowedRoles, router]);

  if (!isInitialized || isLoading || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!allowedRoles.includes(profile.role)) {
    return null;
  }

  return <>{children}</>;
}
