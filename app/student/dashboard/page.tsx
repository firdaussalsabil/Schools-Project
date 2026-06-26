"use client";

import { BookOpen, TrendingUp, Award, Clock } from "lucide-react";

const stats = [
  { label: "Materi Dipelajari", value: "6/12", icon: BookOpen, color: "bg-blue-500" },
  { label: "Rata-rata Nilai", value: "82.3", icon: TrendingUp, color: "bg-green-500" },
  { label: "Peringkat Kelas", value: "#5", icon: Award, color: "bg-purple-500" },
  { label: "Tugas Mendatang", value: "3", icon: Clock, color: "bg-orange-500" },
];

export default function StudentDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Siswa</h2>
      <p className="mt-1 text-sm text-gray-500">Pantau progress belajar kamu.</p>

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
          <h3 className="text-lg font-semibold text-gray-900">Progress per Komponen</h3>
          <p className="mt-4 text-sm text-gray-500">Grafik progress akan tampil di sini.</p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Materi Terbaru</h3>
          <p className="mt-4 text-sm text-gray-500">Belum ada materi baru.</p>
        </div>
      </div>
    </div>
  );
}
