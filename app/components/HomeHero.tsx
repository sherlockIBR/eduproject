"use client";

import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

type HomeHeroProps = {
  onEnter: () => void;
};

export default function HomeHero({ onEnter }: HomeHeroProps) {
  const { language, setLanguage } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const currentLang = (language || "en").toLowerCase();

  const t = {
    en: {
      badge: "EduGlobal AI",
      title: "Find your perfect university with AI",
      subtitle:
        "Discover universities, scholarships, and global opportunities with a smart platform built for students.",
      enter: "Enter Platform",
      countries: "Countries",
      universities: "Universities",
      scholarships: "Scholarships",
      studentGoal: "Student Goal",
      goalText:
        "I want to study Computer Science in Europe with a moderate budget and scholarship options.",
      region: "Region",
      budget: "Budget",
      program: "Program",
      scholarship: "Scholarship",
      preferred: "Preferred",
      cta: "AI matching experience coming next",
    },
    ru: {
      badge: "EduGlobal AI",
      title: "Найди идеальный университет с помощью AI",
      subtitle:
        "Открой университеты, стипендии и глобальные возможности на умной платформе для студентов.",
      enter: "Перейти в платформу",
      countries: "Страны",
      universities: "Университеты",
      scholarships: "Стипендии",
      studentGoal: "Цель студента",
      goalText:
        "Я хочу изучать Computer Science в Европе с умеренным бюджетом и возможностями стипендии.",
      region: "Регион",
      budget: "Бюджет",
      program: "Программа",
      scholarship: "Стипендия",
      preferred: "Предпочтительно",
      cta: "AI-подбор скоро появится",
    },
    uz: {
      badge: "EduGlobal AI",
      title: "AI yordamida o'zingizga mos universitetni toping",
      subtitle:
        "Talabalar uchun yaratilgan aqlli platforma orqali universitetlar, grantlar va global imkoniyatlarni kashf eting.",
      enter: "Platformaga kirish",
      countries: "Davlatlar",
      universities: "Universitetlar",
      scholarships: "Grantlar",
      studentGoal: "Talaba maqsadi",
      goalText:
        "Men Yevropada Computer Science yo'nalishida o'qishni, o'rtacha budjet va grant imkoniyatlari bilan xohlayman.",
      region: "Hudud",
      budget: "Budjet",
      program: "Dastur",
      scholarship: "Grant",
      preferred: "Afzal",
      cta: "AI moslashtirish tez orada qo'shiladi",
    },
  } as const;

  const tr = t[currentLang as keyof typeof t] || t.en;

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0b1020] text-white flex items-center">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto w-full px-6 md:px-10 grid md:grid-cols-[minmax(0,620px)_minmax(0,1fr)] gap-12 md:gap-16 items-start">

        <div className="pt-6 md:pt-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400 text-black font-semibold text-sm shadow-lg">
              {tr.badge}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="rounded-lg px-3 py-2 text-sm font-semibold transition border bg-white/10 border-white/15 text-white hover:border-yellow-400 hover:text-yellow-300 backdrop-blur-md"
              >
                {(language || "en").toUpperCase()} ▾
              </button>

              {showLangMenu && (
                <div className="absolute left-0 mt-2 w-40 rounded-xl shadow-xl z-50 bg-[#11182d] border border-white/10 text-white overflow-hidden">
                  {[
                    { code: "en", label: "English" },
                    { code: "ru", label: "Русский" },
                    { code: "uz", label: "O'zbek" },
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLanguage(l.code as any);
                        setShowLangMenu(false);
                      }}
                      className="block w-full text-left px-4 py-3 text-sm hover:bg-white/10 transition"
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <h1 className="max-w-[620px] text-4xl md:text-[64px] font-extrabold leading-[0.97] tracking-tight text-white">
            {tr.title}
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-[540px] leading-[1.65]">
            {tr.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={onEnter}
              className="relative overflow-hidden rounded-2xl bg-yellow-400 px-7 py-3.5 text-black font-semibold shadow-[0_16px_40px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.02] hover:bg-yellow-300 hover:shadow-[0_22px_50px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.55)]"
            >
              <span className="relative z-10">{tr.enter}</span>
              <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/60" />
            </button>
          </div>

          <div className="mt-11 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[620px]">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
              <p className="text-sm text-gray-400">{tr.countries}</p>
              <p className="text-xl font-bold mt-1">50+</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
              <p className="text-sm text-gray-400">{tr.universities}</p>
              <p className="text-xl font-bold mt-1">10k+</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
              <p className="text-sm text-gray-400">{tr.scholarships}</p>
              <p className="text-xl font-bold mt-1">1k+</p>
            </div>
          </div>
        </div>

        <div className="relative rounded-[32px] border border-white/10 p-6 md:p-7 overflow-hidden bg-[linear-gradient(145deg,#0b1a3a_0%,#0a1430_40%,#081126_100%)] shadow-[0_30px_90px_rgba(0,0,0,0.6)] transition-all duration-500 hover:shadow-[0_50px_140px_rgba(0,0,0,0.8)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.18),transparent_60%)]"></div>
          <div className="mb-4 rounded-[20px] border border-white/10 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/20 flex items-center gap-3">
            <div className="bg-yellow-500 shadow-[0_10px_30px_rgba(234,179,8,0.4)] rounded-md w-9 h-9 flex items-center justify-center">
              {/* Icon could go here */}
            </div>
            <div>
              <p className="mb-3 text-sm text-white/50">{tr.studentGoal}</p>
              <p className="text-[18px] font-semibold leading-[1.55] text-white">
                {tr.goalText}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="min-h-[116px] rounded-[20px] border border-white/10 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/20">
              <p className="text-sm text-white/50">{tr.region}</p>
              <p className="mt-3 text-[20px] font-semibold text-white">Europe</p>
            </div>

            <div className="min-h-[116px] rounded-[20px] border border-white/10 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/20">
              <p className="text-sm text-white/50">{tr.budget}</p>
              <p className="mt-3 text-[20px] font-semibold text-white">$8k – $15k</p>
            </div>

            <div className="min-h-[116px] rounded-[20px] border border-white/10 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/20">
              <p className="text-sm text-white/50">{tr.program}</p>
              <p className="mt-3 text-[20px] font-semibold text-white">Computer Science</p>
            </div>

            <div className="min-h-[116px] rounded-[20px] border border-white/10 bg-white/5 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/20">
              <p className="text-sm text-white/50">{tr.scholarship}</p>
              <p className="mt-3 text-[20px] font-semibold text-white">{tr.preferred}</p>
            </div>
          </div>

          <div className="mt-5 cursor-pointer rounded-[20px] bg-yellow-400 px-5 py-4 text-center font-bold text-black shadow-[0_20px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-300 hover:scale-[1.02] hover:bg-yellow-300 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.7)]">
            {tr.cta}
          </div>
        </div>
      </div>
    </section>
  );
}