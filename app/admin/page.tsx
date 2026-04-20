"use client";

import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 p-12">
      <h1 className="text-4xl font-bold mb-10 text-gray-900">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-4xl">

        <button
          onClick={() => router.push("/admin/universities")}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-left"
        >
          <div className="text-xl font-semibold mb-2 text-gray-900">➕ Add University</div>
          <p className="text-gray-700 text-sm">
            Create and manage universities
          </p>
        </button>

        <button
          onClick={() => router.push("/admin/scholarships")}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-left"
        >
          <div className="text-xl font-semibold mb-2 text-gray-900">➕ Add Scholarship</div>
          <p className="text-gray-700 text-sm">
            Add international grants and scholarships
          </p>
        </button>

        <button
          onClick={() => router.push("/admin/internships")}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-left"
        >
          <div className="text-xl font-semibold mb-2 text-gray-900">➕ Add Internship</div>
          <p className="text-gray-700 text-sm">
            Add internship opportunities
          </p>
        </button>

        <button
          onClick={() => router.push("/admin/list")}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-left"
        >
          <div className="text-xl font-semibold mb-2 text-gray-900">📋 Universities List</div>
          <p className="text-gray-700 text-sm">
            View and manage all universities
          </p>
        </button>

        <button
          onClick={() => router.push("/admin/filters")}
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-left"
        >
          <div className="text-xl font-semibold mb-2 text-gray-900">⚙️ Smart Filters</div>
          <p className="text-gray-700 text-sm">
            Manage countries, degrees and advanced search filters
          </p>
        </button>

      </div>
    </div>
  );
}
