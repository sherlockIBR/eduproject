"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
);

export default function Page() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [tuition, setTuition] = useState("");
  const [bulkText, setBulkText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    let error;

    if (bulkText.trim()) {
      const rows = bulkText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [title, location] = line.split("|");
          return {
            title: title?.trim(),
            location: location?.trim(),
            type: "University"
          };
        });

      const result = await supabase.from("universities").insert(rows);
      error = result.error;
    } else {
      const result = await supabase.from("universities").insert({
        title: name,
        location: country,
        type: "University"
      });
      error = result.error;
    }

    if (error) {
      alert("Error saving university");
      console.error(error);
      return;
    }

    alert("University added (saved to database)");

    setName("");
    setCountry("");
    setTuition("");
    setBulkText("");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">
        Add University
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow max-w-xl space-y-4"
      >
        <input
          placeholder="University name"
          className="w-full border p-3 rounded-lg text-gray-900 placeholder-gray-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Country"
          className="w-full border p-3 rounded-lg text-gray-900 placeholder-gray-500"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <input
          placeholder="Tuition"
          className="w-full border p-3 rounded-lg text-gray-900 placeholder-gray-500"
          value={tuition}
          onChange={(e) => setTuition(e.target.value)}
        />

        <textarea
          placeholder="Bulk add (Name | Country per line). Example:
Harvard University | USA
MIT | USA
TSUE | Uzbekistan"
          className="w-full border p-3 rounded-lg text-gray-900 placeholder-gray-500 h-40"
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Add University
        </button>
      </form>
    </div>
  );
}