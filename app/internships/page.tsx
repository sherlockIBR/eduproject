"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";

const internships = [
  {
    id: "google",
    title: "google",
    company: "Google",
    country: "USA",
    salary: "$6000 / month",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    id: "microsoft",
    title: "microsoft",
    company: "Microsoft",
    country: "USA",
    salary: "$5500 / month",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    id: "amazon",
    title: "amazon",
    company: "Amazon",
    country: "Germany",
    salary: "€4000 / month",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
];

export default function InternshipsPage() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { language } = useLanguage();
  const lang = language?.toUpperCase();

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold text-gray-900">
            {lang === "RU" ? "Стажировки" : lang === "UZ" ? "Stajirovkalar" : "Internships"}
          </h1>
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:underline whitespace-nowrap"
          >
            {lang === "RU" ? "← Назад" : lang === "UZ" ? "← Orqaga" : "← Back"}
          </button>
        </div>
        <p className="text-gray-600 mb-8 text-lg">
          {lang === "RU"
            ? "Найдите международные стажировки и программы практики в лучших компаниях мира"
            : lang === "UZ"
            ? "Dunyoning eng yaxshi kompaniyalarida xalqaro stajirovkalarni toping"
            : "Find international internships and training programs at top companies around the world"}
        </p>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <input
            type="text"
            placeholder={lang === "RU" ? "Поиск стажировок..." : lang === "UZ" ? "Stajirovkalarni qidirish..." : "Search internships..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[250px] max-w-md px-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="px-5 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-medium">
            {lang === "RU" ? "Фильтр" : lang === "UZ" ? "Filtr" : "Filter"}
          </button>
        </div>

        <div className="mt-20 text-center">
          <div className="text-6xl mb-6">🚧</div>
          <h2 className="text-2xl font-semibold mb-2">
            {lang === "RU"
              ? "Скоро здесь появятся стажировки"
              : lang === "UZ"
              ? "Tez orada bu yerda stajirovkalar paydo bo‘ladi"
              : "Internships coming soon"}
          </h2>
          <p className="text-gray-500">
            {lang === "RU"
              ? "Мы добавим лучшие международные стажировки в ближайшее время."
              : lang === "UZ"
              ? "Tez orada eng yaxshi xalqaro stajirovkalar qo‘shiladi."
              : "We will add the best international internships very soon."}
          </p>
        </div>
      </div>
    </main>
  );
}
