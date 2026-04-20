import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";

console.log("Import script started...");
console.log("SUPABASE_URL:", process.env.NEXT_PUBLIC_SUPABASE_URL ? "loaded" : "missing");
console.log("SUPABASE_KEY:", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "loaded" : "missing");

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error("Supabase environment variables are missing in .env.local");
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function importUniversities() {
  try {
    console.log("Loading universities dataset...");
    console.log("Fetching universities from GitHub dataset...");

    // Use stable GitHub dataset instead of Hipolabs API
    const datasetUrl =
      "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";
    console.log("Downloading universities dataset...");

    const res = await fetch(datasetUrl);
    console.log("API response status:", res.status);

    if (!res.ok) {
      throw new Error("Failed to download universities dataset");
    }

    const universities: any[] = await res.json();

    console.log(`Loaded ${universities.length} universities`);

    const formatted: any[] = [];

    for (const u of universities) {
      const image = `https://source.unsplash.com/1600x900/?${encodeURIComponent(
        u.name + " university campus"
      )}`;

      formatted.push({
        title: u.name,
        location: u.country,
        type: "University",
        website: u.web_pages?.[0] || null,
        image: image
      });
    }

    console.log("Saving universities to Supabase in batches...");

    const batchSize = 500;

    for (let i = 0; i < formatted.length; i += batchSize) {
      const batch = formatted.slice(i, i + batchSize);

      const { error } = await supabase
        .from("universities")
        .upsert(batch, { onConflict: "title" });

      if (error) {
        console.error("Batch insert error:", error);
        return;
      }

      console.log(`Inserted ${i + batch.length} universities`);
    }

    console.log("Universities imported successfully!");
  } catch (err) {
    console.error("Script failed:", err);
  }
}

importUniversities();
