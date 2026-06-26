"use client";

import { BookOpen, Users, FileText, TrendingUp } from "lucide-react";

const stats = [
  { label: "Total Materi", value: "12", icon: BookOpen, color: "bg-blue-500" },
  { label: "Total Siswa", value: "48", icon: Users, color: "bg-green-500" },
  { label: "Rata-rata Nilai", value: "78.5", icon: TrendingUp, color: "bg-purple-500" },
  { label: "Tugas Perlu Dinilai", value: "8", icon: FileText, color: "bg-orange-500" },
];

export default function TeacherDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Guru</h2>
      <p className="mt-1 text-sm text-gray-500">Selamat datang di dashboard guru.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`rounded-lg ${stat.color} p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Aktivitas Terbaru</h3>
          <p className="mt-4 text-sm text-gray-500">Belum ada aktivitas.</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Materi Mendatang</h3>
          <p className="mt-4 text-sm text-gray-500">Belum ada materi terjadiwal.</p>
        </div>
      </div>
    </div>
  );
}
