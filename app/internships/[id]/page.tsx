"use client";

import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";

export default function InternshipPage() {
  const params = useParams();
  const router = useRouter();
  const { language } = useLanguage();
  const lang = language?.toUpperCase();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => router.back()}
          className="text-blue-600 hover:underline mb-6"
        >
          {lang === "RU" ? "← Назад" : lang === "UZ" ? "← Orqaga" : "← Back"}
        </button>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Internship"
            className="w-full h-96 object-cover"
          />

          <div className="p-8">

            <h1 className="text-4xl font-bold text-gray-900 mb-4 capitalize">
              {lang === "RU" ? "Стажировка" : lang === "UZ" ? "Stajirovka" : "Internship"}: {id}
            </h1>

            <div className="grid grid-cols-2 gap-6 text-lg">

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Компания" : lang === "UZ" ? "Kompaniya" : "Company"}</p>
                <p className="font-semibold text-gray-900">Example Company</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Зарплата" : lang === "UZ" ? "Maosh" : "Salary"}</p>
                <p className="font-semibold text-blue-600">$5000 / month</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Страна" : lang === "UZ" ? "Mamlakat" : "Country"}</p>
                <p className="font-semibold text-gray-900">USA</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Длительность" : lang === "UZ" ? "Davomiyligi" : "Duration"}</p>
                <p className="font-semibold text-gray-900">3 months</p>
              </div>

            </div>

            <div className="mt-10">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
                {lang === "RU" ? "Подать заявку" : lang === "UZ" ? "Ariza berish" : "Apply Now"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
