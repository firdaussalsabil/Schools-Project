"use client";

import { AuthGuard } from "@/components/guards/auth-guard";
import { RoleGuard } from "@/components/guards/role-guard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";
import { BookOpen, BarChart3, FileText, BookMarked, LogOut } from "lucide-react";

const navItems = [
  { href: "/student/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/student/materials", label: "Materi", icon: BookOpen },
  { href: "/student/grades", label: "Nilai", icon: FileText },
  { href: "/student/books", label: "Buku Digital", icon: BookMarked },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const signOut = useAuthStore((s) => s.signOut);
  const profile = useAuthStore((s) => s.profile);

  return (
    <AuthGuard>
      <RoleGuard allowedRoles={["STUDENT"]}>
        <div className="flex h-screen flex-col">
          <header className="flex items-center justify-between border-b bg-white px-6 py-3">
            <h1 className="text-lg font-semibold text-gray-900">
              Cambridge Learning Hub
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">{profile?.full_name || profile?.email}</span>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
              >
                <LogOut className="h-4 w-4" /> Keluar
              </button>
            </div>
          </header>
          <div className="flex flex-1">
            <nav className="w-56 border-r bg-gray-50 p-4">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                          isActive
                            ? "bg-blue-100 text-blue-700"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <main className="flex-1 overflow-auto bg-gray-50 p-6">{children}</main>
          </div>
        </div>
      </RoleGuard>
    </AuthGuard>
  );
}
