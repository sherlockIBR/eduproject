"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
);

export default function Page() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function loadUniversities() {
    const { data, error } = await supabase
      .from("universities")
      .select("*")
      .order("id", { ascending: false });

    if (!error && data) {
      setUniversities(data);
    }

    setLoading(false);
  }

  async function deleteUniversity(id: string) {
    const confirmDelete = confirm("Delete this university?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("universities")
      .delete()
      .eq("id", id);

    if (!error) {
      loadUniversities();
    }
  }

  useEffect(() => {
    loadUniversities();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Universities (Admin)
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr className="text-gray-900 font-semibold">
                <th className="p-4 text-gray-900">University</th>
                <th className="p-4 text-gray-900">Country</th>
                <th className="p-4 text-gray-900">Type</th>
                <th className="p-4 text-gray-900">Actions</th>
              </tr>
            </thead>

            <tbody>
              {universities.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="p-4 font-medium text-gray-900">
                    {u.title}
                  </td>

                  <td className="p-4 text-gray-700">
                    {u.location}
                  </td>

                  <td className="p-4 text-gray-700">
                    {u.type}
                  </td>

                  <td className="p-4 flex items-center gap-3">
                    <button
                      onClick={() => router.push(`/admin/edit/${u.id}`)}
                      style={{ backgroundColor: "#2563eb", color: "white", padding: "8px 14px", borderRadius: "6px", border: "1px solid #1e40af", fontWeight: "600" }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteUniversity(u.id)}
                      style={{ backgroundColor: "#dc2626", color: "white", padding: "8px 14px", borderRadius: "6px", border: "1px solid #991b1b", fontWeight: "600" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
} 