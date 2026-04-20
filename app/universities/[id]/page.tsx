"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { useLanguage } from "../../context/LanguageContext";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface University {
  id: string;
  title: string;
  location: string;
  image?: string;
  description?: string;
  price?: string | number;
  ranking?: string | number;
  students?: string | number;
  languageOfStudy?: string;
  duration?: string;
  history?: string;
  ielts?: number;
  sat?: number;
}

export default function UniversityPage() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const { language } = useLanguage();
  const lang = language?.toUpperCase();

  const [university, setUniversity] = useState<University | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("overview");

  const [scrollProgress, setScrollProgress] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
    comment: "",
  });

useEffect(() => {
  let ticking = false;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    setScrollProgress(progress);
    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["overview", "stats", "history", "education", "research", "career"];
      let current = "overview";

      for (let id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 200 && top >= -200) {
            current = id;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchUniversity = async () => {
      const { data } = await supabase
        .from("universities")
        .select("*")
        .eq("id", id)
        .single();

      if (data) setUniversity(data);
      setLoading(false);
    };

    if (id) fetchUniversity();
  }, [id]);

  if (loading)
    return (
      <main className="min-h-screen bg-white p-10 animate-pulse">
        <div className="max-w-[1200px] mx-auto space-y-10">
          {/* hero skeleton */}
          <div className="w-full h-[460px] bg-gray-200 rounded-lg" />

          <div className="grid grid-cols-12 gap-10">
            {/* sidebar skeleton */}
            <div className="col-span-3 space-y-4 hidden lg:block">
              <div className="h-4 w-32 bg-gray-200 rounded" />
              <div className="h-4 w-28 bg-gray-200 rounded" />
              <div className="h-4 w-36 bg-gray-200 rounded" />
              <div className="h-4 w-24 bg-gray-200 rounded" />
            </div>

            {/* content skeleton */}
            <div className="col-span-12 lg:col-span-9 space-y-6">
              <div className="h-4 w-full bg-gray-200 rounded" />
              <div className="h-4 w-5/6 bg-gray-200 rounded" />
              <div className="h-4 w-2/3 bg-gray-200 rounded" />

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6">
                <div className="h-24 bg-gray-200 rounded-lg" />
                <div className="h-24 bg-gray-200 rounded-lg" />
                <div className="h-24 bg-gray-200 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  if (!university) return <p className="p-10">University not found</p>;


  return (
    <main className="relative min-h-screen bg-white">

      {/* PROGRESS BAR */}
      <div
        className="fixed top-0 left-0 h-1 bg-blue-500 z-[9999]"
        style={{
          transform: `scaleX(${scrollProgress / 100})`,
          transformOrigin: "left",
          willChange: "transform",
        }}
      />

      {/* TOP NAVBAR */}
      <header className="relative w-full overflow-hidden">
        {/* dark base */}
        <div className="absolute inset-0 bg-[#001B44]" />

        {/* diagonal yellow */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FFD15A] via-[#F5B400] to-[#D99800]"
          style={{ clipPath: "polygon(0 0, 60% 0, 45% 100%, 0 100%)" }}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto flex items-center justify-between px-6 py-4 gap-6 text-white">
          
          {/* LOGO */}
          <div className="flex items-center gap-3 mr-10">
            <div className="relative w-10 h-10 md:w-20 md:h-20 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 160" className="w-10 h-10 md:w-20 md:h-20">
                <polygon points="40,50 80,30 120,50 80,70" fill="#0f172a" />
                <rect x="72" y="70" width="16" height="10" fill="#0f172a" />
                <line x1="120" y1="50" x2="135" y2="65" stroke="#0f172a" strokeWidth="3" />

                <ellipse cx="80" cy="90" rx="45" ry="50" fill="#172554" />
                <ellipse cx="40" cy="95" rx="18" ry="28" fill="#172554" />
                <ellipse cx="120" cy="95" rx="18" ry="28" fill="#172554" />

                <circle cx="65" cy="75" r="18" fill="white" />
                <circle cx="95" cy="75" r="18" fill="white" />

                <circle cx="65" cy="75" r="8" fill="black" />
                <circle cx="95" cy="75" r="8" fill="black" />

                <rect x="47" y="57" width="36" height="0" fill="black" rx="18">
                  <animate attributeName="height" values="0;0;36;0;0" keyTimes="0;0.9;0.95;0.97;1" dur="4s" repeatCount="indefinite" />
                </rect>

                <rect x="77" y="57" width="36" height="0" fill="black" rx="18">
                  <animate attributeName="height" values="0;0;36;0;0" keyTimes="0;0.9;0.95;0.97;1" dur="4s" repeatCount="indefinite" />
                </rect>

                <polygon points="80,88 70,105 90,105" fill="#ffffff" />

                <rect x="40" y="135" width="80" height="10" fill="#172554" rx="3" />
                <rect x="50" y="145" width="60" height="6" fill="white" rx="2" />
              </svg>
            </div>

            <span className="text-base md:text-2xl font-bold tracking-tight text-black">
              EduGlobal
            </span>
          </div>


          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded-md text-sm font-medium">
              {lang || "EN"} ▾
            </button>

            <div className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium flex items-center gap-6">
              <button className="hover:opacity-70 transition">
                Стипендии
              </button>

              <button className="hover:opacity-70 transition">
                Стажировки
              </button>
            </div>
          </div>

        </div>
      </header>

      <div className="px-10 py-16">

      {/* BACKGROUND GRID */}
      <div
        className="pointer-events-none absolute inset-x-0 top-32 bottom-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <button
        onClick={() => router.back()}
        className="mb-8 ml-auto relative z-10 flex items-center gap-2 bg-blue-950 text-white px-5 py-2 rounded-xl hover:bg-blue-900 transition shadow-sm"
      >
        {lang === "RU" ? "← Назад" : lang === "UZ" ? "← Orqaga" : "← Back"}
      </button>

      <div className="relative w-full bg-white">

        {/* HERO IMAGE */}
        <div className="relative w-full h-[460px] overflow-hidden">
          <img
            src={university.image || "/fallback.jpg"}
            alt={university.title}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              target.src = "/fallback.jpg";
            }}
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* HERO TEXT */}
          <div className="absolute bottom-12 left-20 text-white">
            <h1 className="text-5xl font-bold mb-2">
              {university.title}
            </h1>

            <p className="text-lg opacity-90">
              📍 {university.location}
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Apply Now
            </button>
          </div>
        </div>

        <div className="px-20 py-12 grid grid-cols-12 gap-12">

          {/* SIDEBAR MENU */}
          <aside className="col-span-3 hidden lg:block">
            <div className="sticky top-32 text-sm">
              <div className="relative flex flex-col gap-2 pl-3">
                {/* Animated Active Indicator Bar */}
                <div className="relative">
                  <div
                    className="absolute left-0 w-1 bg-blue-500 rounded transition-all duration-300"
                    style={{
                      top:
                        activeSection === "overview"
                          ? "0px"
                          : activeSection === "stats"
                          ? "40px"
                          : activeSection === "history"
                          ? "80px"
                          : activeSection === "education"
                          ? "120px"
                          : activeSection === "research"
                          ? "160px"
                          : "200px",
                      height: "32px",
                    }}
                  />
                </div>

                <a
                  href="#overview"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("overview");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    activeSection === "overview"
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                  }`}
                >
                  Overview
                </a>

                <a
                  href="#stats"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("stats");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    activeSection === "stats"
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                  }`}
                >
                  Key statistics
                </a>

                {university.history && (
                  <a
                    href="#history"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById("history");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                      activeSection === "history"
                        ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                        : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                    }`}
                  >
                    History
                  </a>
                )}

                <a
                  href="#education"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("education");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    activeSection === "education"
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                  }`}
                >
                  Education
                </a>

                <a
                  href="#research"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("research");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    activeSection === "research"
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                  }`}
                >
                  Research
                </a>

                <a
                  href="#career"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("career");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`block px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                    activeSection === "career"
                      ? "bg-blue-50 text-blue-600 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-black hover:translate-x-1"
                  }`}
                >
                  Career
                </a>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="col-span-12 lg:col-span-9">
            <div className="space-y-14 bg-white rounded-2xl shadow-lg border border-gray-100 p-10">

            {/* OVERVIEW */}
            <section id="overview" className="scroll-mt-40">
              {university.description && (
                <p className="text-gray-700 leading-relaxed">
                  {university.description}
                </p>
              )}
            </section>

            {/* STATISTICS */}
            <section id="stats" className="scroll-mt-40 border-t pt-10">
              <h2 className="text-2xl font-semibold mb-6">
                Key statistics
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                {university.price && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">Tuition</p>
                    <p className="font-semibold text-lg">{university.price}</p>
                  </div>
                )}

                {university.ranking && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">Ranking</p>
                    <p className="font-semibold text-lg">{university.ranking}</p>
                  </div>
                )}

                {university.students && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">Students</p>
                    <p className="font-semibold text-lg">{university.students}</p>
                  </div>
                )}

                {university.languageOfStudy && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">Language</p>
                    <p className="font-semibold text-lg">
                      {university.languageOfStudy}
                    </p>
                  </div>
                )}

                {university.ielts && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">IELTS</p>
                    <p className="font-semibold text-lg">{university.ielts}</p>
                  </div>
                )}

                {university.sat && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">SAT</p>
                    <p className="font-semibold text-lg">{university.sat}</p>
                  </div>
                )}

                {university.duration && (
                  <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    <p className="text-gray-500 text-sm mb-1">Duration</p>
                    <p className="font-semibold text-lg">{university.duration}</p>
                  </div>
                )}

              </div>
            </section>

            {/* HISTORY */}
            {university.history && (
              <section id="history" className="scroll-mt-40 border-t pt-10">
                <h2 className="text-2xl font-semibold mb-3">
                  History
                </h2>

                <p className="text-gray-700 leading-relaxed">
                  {university.history}
                </p>
              </section>
            )}

            {/* EDUCATION */}
            <section id="education" className="scroll-mt-40 border-t pt-10">
              <h2 className="text-2xl font-semibold mb-3">
                Education
              </h2>

              <p className="text-gray-700">
                {university.title} offers modern education programs for
                international students combining academic knowledge,
                research opportunities and global career preparation.
              </p>
            </section>

            {/* RESEARCH */}
            <section id="research" className="scroll-mt-40 border-t pt-10">
              <h2 className="text-2xl font-semibold mb-3">
                Research
              </h2>

              <p className="text-gray-700">
                The university conducts research across multiple
                disciplines and collaborates with international
                institutions and industry partners.
              </p>
            </section>

            {/* CAREER */}
            <section id="career" className="scroll-mt-40 border-t pt-10">
              <h2 className="text-2xl font-semibold mb-3">
                Career
              </h2>

              <p className="text-gray-700">
                Graduates from {university.title} receive strong career
                support, internships and international employment
                opportunities.
              </p>
            </section>

            </div>
          </div>
        </div>
      </div>
      {/* FOOTER */}
      <footer className="mt-24 relative w-screen left-1/2 -translate-x-1/2 overflow-hidden">
        {/* dark base */}
        <div className="absolute inset-0 bg-[#001B44]" />

        {/* diagonal yellow gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#FFD15A] via-[#F5B400] to-[#D99800]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 60%)" }}
        />

        <div className="relative z-10 max-w-[1100px] mx-auto px-10 py-20 grid md:grid-cols-2 gap-16 text-white">
          
          {/* left column */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">
              О EduGlobal
            </h3>

            <p className="opacity-90 leading-relaxed">
              EduGlobal — платформа для поиска университетов по всему миру.
              Мы помогаем студентам находить лучшие программы,
              сравнивать университеты и подавать заявки на обучение
              за рубежом.
            </p>

            <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Связаться с нами
            </button>
          </div>

          {/* right column */}
          <div className="space-y-6 flex flex-col items-start">
            <h3 className="text-xl font-semibold">
              Мы в соцсетях
            </h3>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex hover:scale-110 transition -mt-3"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                className="w-10 h-10 text-white"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="17" cy="7" r="1.5" fill="currentColor" />
              </svg>
            </a>
          </div>

        </div>
      </footer>

    </div>

    {/* FORM MODAL */}
    {showForm && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
        <div className="bg-white p-8 rounded-xl w-[400px] space-y-4 shadow-xl">
          <h2 className="text-xl font-semibold text-center">
            Apply Now
          </h2>

          <input
            placeholder="Name"
            className="w-full border p-2 rounded"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            placeholder="Phone"
            className="w-full border p-2 rounded"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />

          <input
            placeholder="Email"
            className="w-full border p-2 rounded"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            placeholder="Country"
            className="w-full border p-2 rounded"
            value={formData.country}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
          />

          <textarea
            placeholder="Comment (optional)"
            className="w-full border p-2 rounded"
            value={formData.comment}
            onChange={(e) =>
              setFormData({ ...formData, comment: e.target.value })
            }
          />

          <button
            onClick={async () => {
              if (!formData.name || !formData.phone || !formData.email) {
                alert("Please fill all fields");
                return;
              }

              const { error } = await supabase.from("applications").insert([
                {
                  name: formData.name,
                  phone: formData.phone,
                  email: formData.email,
                  country: formData.country,
                  comment: formData.comment,
                  university_id: university?.id,
                },
              ]);

              if (error) {
                alert("Error sending application");
                console.error(error);
                return;
              }

              alert("Application submitted successfully 🚀");

              setFormData({ name: "", phone: "", email: "", country: "", comment: "" });
              setShowForm(false);
            }}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Submit
          </button>

          <button
            onClick={() => setShowForm(false)}
            className="w-full text-gray-500 text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    )}
    </main>
  );
}
