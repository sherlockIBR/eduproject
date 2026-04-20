"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
);

export default function EditUniversity() {
  const { id } = useParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  async function loadUniversity() {
    const { data } = await supabase
      .from("universities")
      .select("*")
      .eq("id", id)
      .single();

    if (data) {
      setTitle(data.title);
      setLocation(data.location);
      setType(data.type);
    }
  }

  async function updateUniversity() {
    await supabase
      .from("universities")
      .update({
        title,
        location,
        type,
      })
      .eq("id", id);

    alert("University updated");

    router.push("/admin/list");
  }

  useEffect(() => {
    loadUniversity();
  }, []);

  return (
    <div className="min-h-screen p-12 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Edit University</h1>

      <div className="bg-white p-8 rounded-xl shadow max-w-xl">
        <input
          className="w-full border border-gray-400 p-3 mb-4 text-gray-900 placeholder-gray-500 bg-white"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="University name"
        />

        <input
          className="w-full border border-gray-400 p-3 mb-4 text-gray-900 placeholder-gray-500 bg-white"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Country"
        />

        <input
          className="w-full border border-gray-400 p-3 mb-6 text-gray-900 placeholder-gray-500 bg-white"
          value={type}
          onChange={(e) => setType(e.target.value)}
          placeholder="Type"
        />

        <button
          onClick={updateUniversity}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            padding: "10px 16px",
            borderRadius: "6px",
            fontWeight: "600",
          }}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
