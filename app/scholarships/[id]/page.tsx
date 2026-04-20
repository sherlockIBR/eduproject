"use client";

import { useParams, useRouter } from "next/navigation";
import { useLanguage } from "../../context/LanguageContext";

export default function ScholarshipPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const router = useRouter();
  const { language } = useLanguage();
  const lang = language?.toUpperCase();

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
            src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b"
            alt="Scholarship"
            className="w-full h-96 object-cover"
          />

          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 capitalize">
              {lang === "RU" ? "Стипендия" : lang === "UZ" ? "Stipendiya" : "Scholarship"}: {id}
            </h1>

            <p className="text-gray-700 text-lg mb-8">{lang === "RU" ? "Страна" : lang === "UZ" ? "Mamlakat" : "Country"}</p>

            <div className="grid grid-cols-2 gap-6 text-lg">
              <div>
                <p className="text-gray-500">{lang === "RU" ? "Университет" : lang === "UZ" ? "Universitet" : "University"}</p>
                <p className="font-semibold text-gray-900">Example University</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Финансирование" : lang === "UZ" ? "Moliyalashtirish" : "Funding"}</p>
                <p className="font-semibold text-blue-600">$25,000</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Дедлайн" : lang === "UZ" ? "Muddat" : "Deadline"}</p>
                <p className="font-semibold text-gray-900">May 30</p>
              </div>

              <div>
                <p className="text-gray-500">{lang === "RU" ? "Страна" : lang === "UZ" ? "Mamlakat" : "Country"}</p>
                <p className="font-semibold text-gray-900">USA</p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {lang === "RU"
                  ? "Описание программы"
                  : lang === "UZ"
                  ? "Dastur haqida"
                  : "About the Scholarship"}
              </h2>

              <p className="text-gray-700 leading-relaxed">
                {lang === "RU"
                  ? "Эта стипендия предоставляет финансовую поддержку международным студентам для обучения в ведущих университетах."
                  : lang === "UZ"
                  ? "Ushbu stipendiya xalqaro talabalar uchun yetakchi universitetlarda o‘qish uchun moliyaviy yordam beradi."
                  : "This scholarship provides financial support for international students to study at top universities."}
              </p>
            </div>

            {/* Requirements */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {lang === "RU"
                  ? "Требования"
                  : lang === "UZ"
                  ? "Talablar"
                  : "Admission Requirements"}
              </h2>

              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>IELTS 6.5+</li>
                <li>GPA 3.5+</li>
                <li>
                  {lang === "RU"
                    ? "Мотивационное письмо"
                    : lang === "UZ"
                    ? "Motivatsion xat"
                    : "Motivation letter"}
                </li>
                <li>
                  {lang === "RU"
                    ? "Рекомендательные письма"
                    : lang === "UZ"
                    ? "Tavsiyanoma"
                    : "Recommendation letters"}
                </li>
              </ul>
            </div>

            {/* Required Documents */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {lang === "RU"
                  ? "Необходимые документы"
                  : lang === "UZ"
                  ? "Kerakli hujjatlar"
                  : "Required Documents"}
              </h2>

              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Passport</li>
                <li>Diploma / Transcript</li>
                <li>CV / Resume</li>
                <li>English Certificate (IELTS / TOEFL)</li>
                <li>
                  {lang === "RU"
                    ? "Мотивационное письмо"
                    : lang === "UZ"
                    ? "Motivatsion xat"
                    : "Motivation letter"}
                </li>
              </ul>
            </div>

            {/* Eligible Programs */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {lang === "RU"
                  ? "Подходящие направления"
                  : lang === "UZ"
                  ? "Mos yo'nalishlar"
                  : "Eligible Programs"}
              </h2>

              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Computer Science</li>
                <li>Business Administration</li>
                <li>Engineering</li>
                <li>Economics</li>
              </ul>
            </div>

            {/* Who Can Apply */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {lang === "RU"
                  ? "Кто может подать заявку"
                  : lang === "UZ"
                  ? "Kim ariza topshirishi mumkin"
                  : "Who Can Apply"}
              </h2>

              <p className="text-gray-700 leading-relaxed">
                {lang === "RU"
                  ? "Международные студенты с хорошими академическими результатами."
                  : lang === "UZ"
                  ? "Yaxshi akademik natijalarga ega xalqaro talabalar."
                  : "International students with strong academic performance."}
              </p>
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