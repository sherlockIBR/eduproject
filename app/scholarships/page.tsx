"use client";

import { useLanguage } from "../context/LanguageContext";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

export default function ScholarshipsPage() {
  const { language } = useLanguage();
  const lang = language?.toUpperCase();

  const [search, setSearch] = useState("");

  const router = useRouter();

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [scholarships, setScholarships] = useState<any[]>([]);

  const t = {
    title:
      lang === "RU"
        ? "Стипендии"
        : lang === "UZ"
        ? "Grantlar"
        : "Scholarships",

    subtitle:
      lang === "RU"
        ? "Найдите международные стипендии и гранты для обучения за рубежом"
        : lang === "UZ"
        ? "Xorijda o‘qish uchun grant va stipendiyalarni toping"
        : "Find international scholarships and grants to study abroad",

    empty:
      lang === "RU"
        ? "Скоро здесь появятся стипендии"
        : lang === "UZ"
        ? "Tez orada bu yerda grantlar paydo bo‘ladi"
        : "Scholarships will appear here soon",
  };

  useEffect(() => {
    const loadScholarships = async () => {
      const { data, error } = await supabase
        .from("scholarships")
        .select("*");

      if (!error && data) {
        setScholarships(data);
      }
    };

    loadScholarships();
  }, []);

  return (
    <main className="min-h-screen bg-white px-10 py-16 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold">{t.title}</h1>
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline"
          >
            {lang === "RU" ? "← Назад" : lang === "UZ" ? "← Orqaga" : "← Back"}
          </button>
        </div>
        <p className="text-gray-600 mb-10">{t.subtitle}</p>

        <div className="mb-10 flex flex-wrap items-center gap-4">
          <input
            type="text"
            placeholder={lang === "RU" ? "Поиск стипендий..." : lang === "UZ" ? "Grantlarni qidirish..." : "Search scholarships..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[250px] max-w-md px-4 py-3 border rounded-xl shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            className="px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-medium"
          >
            {lang === "RU" ? "Фильтр" : lang === "UZ" ? "Filtr" : "Filter"}
          </button>
        </div>

        <div className="mt-20 text-center">
          <div className="text-6xl mb-6">🚧</div>
          <h2 className="text-2xl font-semibold mb-2">
            {lang === "RU"
              ? "Скоро здесь появятся стипендии"
              : lang === "UZ"
              ? "Tez orada bu yerda grantlar paydo bo‘ladi"
              : "Scholarships coming soon"}
          </h2>
          <p className="text-gray-500">
            {lang === "RU"
              ? "Мы добавим лучшие международные стипендии в ближайшее время."
              : lang === "UZ"
              ? "Tez orada eng yaxshi xalqaro grantlar qo‘shiladi."
              : "We will add the best international scholarships very soon."}
          </p>
        </div>

      </div>
    </main>
  );
}
