 "use client";
import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { usePathname, useSearchParams } from "next/navigation";
import { useLanguage } from "./context/LanguageContext";
import HomeHero from "./components/HomeHero";

const supabase = createClient(
  "https://kgclekmesugdanwhgirm.supabase.co",
  "sb_publishable_8Cb2M4JRzbHVMZ9Wzs_NKg_vyokU8b0"
);

interface Opportunity {
  id?: string;
  title: string;
  location: string;
  type: "University" | "Scholarship";
  image?: string;
  price?: string;
  description?: string;
  ranking?: string;
  students?: string;
  languageOfStudy?: string;
  duration?: string;
  history?: string;
  reviews?: string[];
  website?: string;
  ielts?: string;
  coverageDetails?: string;
  eligibility?: string;
  logo?: string;
  degree?: string;
  attendance?: string;
}

export default function Home() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [selectedDegree, setSelectedDegree] = useState<string>("All");
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { language, setLanguage } = useLanguage();
  const currentLang = (language || "en").toLowerCase();
  const [showLangMenu, setShowLangMenu] = useState(false);

  const darkMode = false;


  const [items, setItems] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [showAI, setShowAI] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");


  useEffect(() => {
    const saved = localStorage.getItem("isRegistered");
    if (saved === "true") {
      setIsRegistered(true);
    }
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setIsRegistered(true);
        setUser(data.session.user);
        localStorage.setItem("isRegistered", "true");
      }
    };
    checkSession();
  }, []);

  useEffect(() => {
    if (searchParams.get("home") === "1") {
      setShowLanding(false);
    }
  }, [searchParams]);

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setIsRegistered(true);
          setUser(session.user);
          localStorage.setItem("isRegistered", "true");
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const fetchUniversities = async () => {
      const recommendedUniversities = [
        "Harvard University",
        "Massachusetts Institute of Technology",
        "Stanford University",
        "University of Oxford",
        "University of Cambridge",
        "ETH Zurich",
        "University College London",
        "Imperial College London",
        "University of Chicago",
        "National University of Singapore",
        "Princeton University",
        "Yale University",
        "Columbia University",
        "University of Pennsylvania",
        "California Institute of Technology",
        "University of Toronto",
        "University of Tokyo",
        "Peking University",
        "Tsinghua University",
        "University of Melbourne",
        "University of Sydney",
        "Seoul National University",
        "King's College London",
        "University of Edinburgh",
        "Technical University of Munich"
      ];

      const { data, error } = await supabase
        .from("universities")
        .select("*")
        .in("title", recommendedUniversities)
        .eq("type", "University");
      console.log("SUPABASE DATA:", data);
      console.log("SUPABASE ERROR:", error);
      if (!error && data) {

        // remove duplicate universities by title
        const uniqueUniversities = Array.from(
          new Map(data.map((u: any) => [u.title, u])).values()
        );

        const withImages = uniqueUniversities.map((uni: any) => ({
          ...uni,
          image: uni.image || null
        }));
        setItems(withImages);
      }

      setLoading(false);
    };

    fetchUniversities();
  }, []);

  const languageConfig: any = {
    en: { currency: "USD", locale: "en-US" },
    ru: { currency: "RUB", locale: "ru-RU" },
    uz: { currency: "UZS", locale: "uz-UZ" },
  };

  const activeConfig = languageConfig[language] || languageConfig.en;

  const t: any = {
    en: {
      browse: "Browse by Opportunity Type",
      featured: "Featured Opportunities",
      viewAll: "View All →",
      heroTitle: "Discover Your Global Education Journey",
      heroDesc: "Search thousands of universities, scholarships, and internships worldwide to find your perfect opportunity.",
      searchPlaceholder: "Search universities, scholarships...",
      searchFull: "Search universities, scholarships, internships...",
      popular: "Popular Countries",
      degree: "Degree Levels",
      tuition: "Tuition",
      ranking: "Ranking",
      studentsLabel: "Students",
      languageLabel: "Language",
      difficulty: "Difficulty",
      acceptance: "Acceptance Rate",
      coverage: "Coverage",
      funding: "Funding Type",
      fullyFunded: "Fully Funded",
      high: "High",
      register: "Register",
      searchBtn: "Search",
      authTitle: "Create Free Account",
      authDesc: "Enter your email to view full details and apply.",
      emailPlaceholder: "Enter your email",
      cancel: "Cancel",
      continue: "Continue",
      countries: ["USA", "United Kingdom", "Canada", "Germany", "Australia", "Uzbekistan"],
      degrees: [
        "Foundation",
        "Certificate",
        "Diploma",
        "Associate",
        "Bachelor's",
        "Master's",
        "MBA",
        "PhD",
        "Postdoc"
      ],
      opUniversities: "Universities",
      opUniversitiesDesc: "Explore top-ranked universities worldwide offering diverse programs and world-class education.",
      opUniversitiesCount: "10,000+ Universities →",
      viewDetails: "View Details →",
      apply: "Apply",
      viewProgramInfo: "View Programme Information",
      yearsSuffix: "years",
      yearSuffix: "year",
      featuredSmall: "Featured",
      featuredBadge: "Featured",
      tagTop: "Top Ranked",
      tagInternational: "International",
      tagEnglish: "English",
      typeUniversity: "University",
      typeScholarship: "Scholarship",
      opScholarships: "Scholarships",
      opScholarshipsDesc: "Find fully-funded and partial scholarships to support your international education journey.",
      opScholarshipsCount: "1,200+ Scholarships →",
      opInternships: "Internships",
      opInternshipsDesc: "Discover international internship opportunities to gain valuable global work experience.",
      opInternshipsCount: "800+ Internships →",
      footerAbout: "About EduGlobal",
      footerAI: "AI Student Advisor",
      footerMarketing: "Our Marketing Services",
      footerCareers: "Careers",
      footerContact: "Contact us",
      footerWebsites: "Our websites",
      footerNationality: "Nationality & currency",
      footerFollow: "Follow us",
      aiTitle: "EduGlobal AI",
      aiIntro: "AI will help you find universities based on your budget, IELTS, and goals 🚀",
    },
    ru: {
      browse: "Поиск по типу возможностей",
      featured: "Популярные возможности",
      viewAll: "Смотреть все →",
      heroTitle: "Открой свой путь к мировому образованию",
      heroDesc: "Ищите тысячи университетов, стипендий и стажировок по всему миру.",
      searchPlaceholder: "Поиск университетов, стипендий...",
      searchFull: "Поиск университетов, стипендий, стажировок...",
      popular: "Популярные страны",
      degree: "Уровни образования",
      tuition: "Стоимость обучения",
      ranking: "Рейтинг",
      studentsLabel: "Студенты",
      languageLabel: "Язык обучения",
      difficulty: "Сложность",
      acceptance: "Процент поступления",
      coverage: "Покрытие",
      funding: "Тип финансирования",
      fullyFunded: "Полностью финансируется",
      high: "Высокая",
      register: "Регистрация",
      searchBtn: "Поиск",
      authTitle: "Создать аккаунт",
      authDesc: "Введите email чтобы посмотреть детали и подать заявку.",
      emailPlaceholder: "Введите ваш email",
      cancel: "Отмена",
      continue: "Продолжить",
      countries: ["США", "Великобритания", "Канада", "Германия", "Австралия", "Узбекистан"],
      degrees: [
        "Подготовительный",
        "Сертификат",
        "Диплом",
        "Ассоциированная степень",
        "Бакалавр",
        "Магистр",
        "MBA",
        "PhD",
        "Постдок"
      ],
      opUniversities: "Университеты",
      opUniversitiesDesc: "Изучайте ведущие университеты мира с разнообразными программами и высоким качеством образования.",
      opUniversitiesCount: "10 000+ Университетов →",
      viewDetails: "Подробнее →",
      apply: "Подать заявку",
      viewProgramInfo: "Смотреть программу",
      yearsSuffix: "лет",
      yearSuffix: "год",
      featuredSmall: "Рекомендуем",
      featuredBadge: "Рекомендуем",
      tagTop: "Топ рейтинг",
      tagInternational: "Международный",
      tagEnglish: "Английский",
      typeUniversity: "Университет",
      typeScholarship: "Стипендия",
      opScholarships: "Стипендии",
      opScholarshipsDesc: "Найдите полностью или частично финансируемые стипендии для обучения за рубежом.",
      opScholarshipsCount: "1 200+ Стипендий →",
      opInternships: "Стажировки",
      opInternshipsDesc: "Откройте международные стажировки для получения глобального опыта работы.",
      opInternshipsCount: "800+ Стажировок →",
      footerAbout: "О EduGlobal",
      footerAI: "AI помощник студента",
      footerMarketing: "Наши маркетинговые услуги",
      footerCareers: "Карьера",
      footerContact: "Связаться с нами",
      footerWebsites: "Наши сайты",
      footerNationality: "Национальность и валюта",
      footerFollow: "Мы в соцсетях",
      aiTitle: "EduGlobal AI",
      aiIntro: "AI поможет подобрать университет под твой бюджет, IELTS и цели 🚀",
    },
    uz: {
      browse: "Imkoniyat turi bo'yicha qidirish",
      featured: "Tavsiya etilgan imkoniyatlar",
      viewAll: "Barchasini ko'rish →",
      heroTitle: "Global ta'lim yo'lingizni boshlang",
      heroDesc: "Butun dunyo bo'ylab universitetlar va grantlarni qidiring.",
      searchPlaceholder: "Universitetlar, grantlar...",
      searchFull: "Universitetlar, grantlar, amaliyot...",
      popular: "Mashhur davlatlar",
      degree: "Ta'lim darajalari",
      tuition: "Kontrakt narxi",
      ranking: "Reyting",
      studentsLabel: "Talabalar",
      languageLabel: "Ta'lim tili",
      difficulty: "Qiyinchilik",
      acceptance: "Qabul darajasi",
      coverage: "Qamrov",
      funding: "Moliyalashtirish turi",
      fullyFunded: "To'liq moliyalashtiriladi",
      high: "Yuqori",
      register: "Ro'yxatdan o'tish",
      searchBtn: "Qidirish",
      authTitle: "Bepul akkaunt yaratish",
      authDesc: "Batafsil ma'lumot va ariza topshirish uchun emailingizni kiriting.",
      emailPlaceholder: "Emailingizni kiriting",
      cancel: "Bekor qilish",
      continue: "Davom etish",
      countries: ["AQSh", "Buyuk Britaniya", "Kanada", "Germaniya", "Avstraliya", "O'zbekiston"],
      degrees: [
        "Tayyorlov",
        "Sertifikat",
        "Diplom",
        "Associate",
        "Bakalavr",
        "Magistr",
        "MBA",
        "PhD",
        "Postdoc"
      ],
      opUniversities: "Universitetlar",
      opUniversitiesDesc: "Dunyo bo'ylab yetakchi universitetlarni va sifatli ta'lim dasturlarini kashf eting.",
      opUniversitiesCount: "10 000+ Universitetlar →",
      viewDetails: "Batafsil →",
      apply: "Ariza topshirish",
      viewProgramInfo: "Dastur haqida",
      yearsSuffix: "yil",
      yearSuffix: "yil",
      featuredSmall: "Tavsiya etilgan",
      featuredBadge: "Tavsiya etilgan",
      tagTop: "Top reyting",
      tagInternational: "Xalqaro",
      tagEnglish: "Ingliz tili",
      typeUniversity: "Universitet",
      typeScholarship: "Grant",
      opScholarships: "Grantlar",
      opScholarshipsDesc: "Xalqaro ta'lim uchun to'liq yoki qisman moliyalashtiriladigan grantlarni toping.",
      opScholarshipsCount: "1 200+ Grantlar →",
      opInternships: "Amaliyot",
      opInternshipsDesc: "Xalqaro ish tajribasi orttirish uchun amaliyot imkoniyatlarini toping.",
      opInternshipsCount: "800+ Amaliyot →",
      footerAbout: "EduGlobal haqida",
      footerAI: "AI Talaba maslahatchisi",
      footerMarketing: "Marketing xizmatlarimiz",
      footerCareers: "Karyera",
      footerContact: "Biz bilan bog'lanish",
      footerWebsites: "Bizning saytlar",
      footerNationality: "Millat va valyuta",
      footerFollow: "Bizni kuzating",
      aiTitle: "EduGlobal AI",
      aiIntro: "AI sizga byudjet, IELTS va maqsadlaringiz asosida universitet topishga yordam beradi 🚀",
    }
  };

  const tr = t[language] || t.en;
  const getStudyDuration = (duration?: string) => {
    if (!duration) return "—";

    const match = String(duration).match(/\d+/);
    if (!match) return duration;

    const years = match[0];
    const suffix = years === "1" ? tr.yearSuffix : tr.yearsSuffix;
    return `${years} ${suffix}`;
  };

  const convertPrice = (usdString: any) => {
    if (usdString === null || usdString === undefined) return "—";

    const str = String(usdString);
    const number = parseFloat(str.replace(/[^0-9.]/g, ""));

    if (isNaN(number)) return "—";

    const fakeRates: any = {
      USD: 1,
      EUR: 0.92,
      RUB: 90,
      UZS: 12500,
      KZT: 470,
      KGS: 89,
      TJS: 11,
      TMT: 3.5,
      AZN: 1.7,
      AMD: 390,
      BYN: 3.2,
      MDL: 18,
      PLN: 4,
      CZK: 23,
      SEK: 10.5,
      NOK: 10.8,
      DKK: 6.9
    };

    const rate = fakeRates[activeConfig.currency] || 1;
    const converted = number * rate;

    return new Intl.NumberFormat(activeConfig.locale, {
      style: "currency",
      currency: activeConfig.currency,
      maximumFractionDigits: 0
    }).format(converted);
  };


  const filteredItems = items.filter((item: Opportunity) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    const matchesCountry =
      selectedCountry === "All" ||
      item.location.toLowerCase().includes(selectedCountry.toLowerCase());

    const matchesDegree =
      selectedDegree === "All" ||
      (item.description &&
        item.description.toLowerCase().includes(selectedDegree.toLowerCase())) ||
      !item.description;

    return matchesSearch && matchesCountry && matchesDegree;
  });

  // Click-away handler for profile menu dropdown
  useEffect(() => {
    const handleClickOutside = () => setShowProfileMenu(false);
    if (showProfileMenu) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [showProfileMenu]);

  if (showLanding) {
    return <HomeHero onEnter={() => setShowLanding(false)} />;
  }

  return (
    <main className="relative min-h-screen text-white overflow-hidden">

      {/* background like HomeHero */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0b1020]"></div>

        {/* grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>
      </div>

      <div className="relative z-10">
      {/* NAVBAR */}
      <nav className={`relative sticky top-0 z-50 px-4 md:px-12 py-1 md:py-5 flex flex-wrap items-center justify-between gap-2 transition-all duration-700 ease-in-out ${
        // keep darkMode logic for nav for now, or refactor as needed
        typeof darkMode !== "undefined"
          ? ""
          : ""
      }`}>
        
        <div className="flex items-center gap-3 mr-10 items-center">
          <div className="relative w-14 h-14 md:w-24 md:h-24 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 20 160 140" className="w-14 h-14 md:w-24 md:h-24 block">
              {/* Graduation Cap */}
              <polygon points="40,50 80,30 120,50 80,70" fill="#172554" />
              <rect x="72" y="70" width="16" height="10" fill="#172554" />
              <line x1="120" y1="50" x2="135" y2="65" stroke="#172554" strokeWidth="3" />

              {/* Body */}
              <ellipse cx="80" cy="90" rx="45" ry="50" fill="#172554" />

              {/* Wings */}
              <ellipse cx="40" cy="95" rx="18" ry="28" fill="#172554" />
              <ellipse cx="120" cy="95" rx="18" ry="28" fill="#172554" />

              {/* Eyes */}
              <circle cx="65" cy="75" r="18" fill="white" />
              <circle cx="95" cy="75" r="18" fill="white" />

              {/* Pupils */}
              <circle cx="65" cy="75" r="8" fill="black" />
              <circle cx="95" cy="75" r="8" fill="black" />

              {/* Eyelids (blink animation) */}
              <rect x="47" y="57" width="36" height="0" fill="black" rx="18">
                <animate
                  attributeName="height"
                  values="0;0;36;0;0"
                  keyTimes="0;0.9;0.95;0.97;1"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </rect>
              <rect x="77" y="57" width="36" height="0" fill="black" rx="18">
                <animate
                  attributeName="height"
                  values="0;0;36;0;0"
                  keyTimes="0;0.9;0.95;0.97;1"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </rect>

              {/* Beak */}
              <polygon points="80,88 70,105 90,105" fill="#dc2626" />

              {/* Books */}
              <rect x="40" y="135" width="80" height="10" fill="#172554" rx="3" />
              <rect x="50" y="145" width="60" height="6" fill="white" rx="2" />
            </svg>
          </div>

          <span className="text-base md:text-2xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
            EduGlobal
          </span>
        </div>


        <div className={`flex flex-wrap items-center gap-3 md:gap-10 font-medium text-base text-gray-700 dark:text-gray-300`}>
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="rounded-full px-4 py-2 flex items-center justify-center text-sm font-semibold bg-white/10 backdrop-blur-xl border border-white/10 text-white hover:bg-white/20 transition"
            >
              {(language || "en").toUpperCase()} ▾
            </button>
            {showLangMenu && (
              <div
                className={`absolute right-0 mt-2 w-56 max-h-80 overflow-y-auto rounded-xl shadow-lg z-50 transition-all duration-300 ${
                  darkMode
                    ? "bg-gray-900 border border-gray-700 text-gray-200"
                    : "bg-white border border-gray-200 text-gray-800"
                }`}
              >
                {(
                  [
                    { code: "en", label: "English" },
                    { code: "ru", label: "Русский" },
                    { code: "uz", label: "O'zbek" }
                  ] as const
                ).map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code as any);
                      setShowLangMenu(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-600 transition"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-3 ml-auto">
            {!isRegistered ? (
              <button
                onClick={() => setShowAuth(true)}
                className="px-4 py-2 text-sm rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-white hover:bg-white/20 transition"
              >
                {tr.register}
              </button>
            ) : null}
          </div>


          <div
            className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)] text-white transition-all duration-500"
          >
            <button
              onClick={() => {
                setShowLanding(true);
                router.push("/");
              }}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <>
                <span>
                  {currentLang === "ru" ? "Главная" : currentLang === "uz" ? "Bosh sahifa" : "Home"}
                </span>
              </>
            </button>

            <button
              onClick={() => router.push("/universities")}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <>
                <span>
                  {currentLang === "ru" ? "Университеты" : currentLang === "uz" ? "Universitetlar" : "Universities"}
                </span>
              </>
            </button>

            <button
              onClick={() => router.push("/scholarships")}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <>
                <span>
                  {currentLang === "ru" ? "Стипендии" : currentLang === "uz" ? "Grantlar" : "Scholarships"}
                </span>
              </>
            </button>

            <button
              onClick={() => router.push("/internships")}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <>
                <span>
                  {currentLang === "ru" ? "Стажировки" : currentLang === "uz" ? "Amaliyot" : "Internships"}
                </span>
              </>
            </button>

            <button
              onClick={() => router.push("/news")}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <span>
                {currentLang === "ru" ? "Новости" : currentLang === "uz" ? "Yangiliklar" : "News"}
              </span>
            </button>
            <button
              onClick={() => router.push("/favorites")}
              className="group relative cursor-pointer text-white transition flex items-center gap-2 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              <span>
                {currentLang === "ru" ? "Избранное" : currentLang === "uz" ? "Sevimlilar" : "Favorites"}
              </span>
            </button>
          </div>

          {!isRegistered ? (
            <button
              onClick={() => setShowAuth(true)}
              className="hidden md:block px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-white hover:bg-white/20 transition"
            >
              {tr.register}
            </button>
          ) : (
            <div className="relative">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  setShowProfileMenu(!showProfileMenu);
                }}
                className="flex items-center gap-4 cursor-pointer select-none"
              >
                <div className="w-11 h-11 rounded-full overflow-hidden shadow-lg">
                  <img
                    src={
                      user?.user_metadata?.avatar_url ||
                      user?.user_metadata?.picture ||
                      "https://i.pravatar.cc/150?img=12"
                    }
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {showProfileMenu && (
                <div className={`absolute right-0 mt-3 w-48 rounded-xl shadow-xl border z-50 ${
                  darkMode
                    ? "bg-gray-800 border-gray-700 text-white"
                    : "bg-white border-gray-200 text-gray-800"
                }`}>
                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      await supabase.auth.signOut();
                      setIsRegistered(false);
                      setUser(null);
                      setShowProfileMenu(false);
                      localStorage.removeItem("isRegistered");
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-red-500 hover:text-white transition rounded-xl"
                  >
                    {currentLang === "ru" ? "Выйти" : currentLang === "uz" ? "Chiqish" : "Logout"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pt-3 pb-4 bg-blue-950">
        <div className="flex w-full rounded-xl overflow-hidden bg-white shadow-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tr.searchPlaceholder}
            className="flex-1 px-4 py-3 text-gray-800 placeholder-gray-500 focus:outline-none text-sm"
          />
        </div>
      </div>

      {/** Click-away handler for profile menu dropdown */}
      {/** This useEffect closes the profile dropdown when clicking outside */}
      {/*
        The effect must be placed inside the component function, not inside JSX.
        So we place it here, after the return, but in reality, it should be above return.
      */}
      {/* Click-away handler useEffect */}
      {/*
        For correct placement, move this up above return if needed.
      */}
      {/* --- Click-away handler for profile menu dropdown --- */}
      {/* eslint-disable-next-line react-hooks/rules-of-hooks */}
      {/*
        useEffect(() => {
          const handleClickOutside = () => setShowProfileMenu(false);
          if (showProfileMenu) {
            window.addEventListener("click", handleClickOutside);
          }
          return () => window.removeEventListener("click", handleClickOutside);
        }, [showProfileMenu]);
      */}

      {/* HERO */}
      <section className="relative text-center py-28 px-6 bg-[#0b1020] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[#0b1020]/80"></div>
          {/* grid */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          </div>
        </div>
        <div className="relative z-10 text-white">
          <h1 className="text-3xl md:text-6xl font-extrabold text-yellow-400 leading-tight tracking-tight max-w-4xl mx-auto drop-shadow-[0_6px_25px_rgba(255,200,0,0.4)]">
            {tr.heroTitle}
          </h1>

          <p className="mt-6 text-gray-200 text-xl max-w-2xl mx-auto drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            {tr.heroDesc}
          </p>

          {/* Search Bar */}
          <div className="mt-12 flex justify-center">
            <div className="hidden md:flex w-full max-w-2xl rounded-full overflow-hidden bg-white/90 backdrop-blur-lg border border-white/30 shadow-2xl">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr.searchFull}
                className="flex-1 px-6 py-4 text-gray-800 placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Popular Countries */}
          <div className="mt-14">
            <p className="text-white mb-5 font-semibold tracking-wide drop-shadow-md">{tr.popular}</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => setSelectedCountry("All")}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedCountry === "All"
                    ? "bg-blue-950 text-white"
                    : "bg-white/90 text-gray-800"
                }`}
              >
                {currentLang === "ru" ? "Все" : currentLang === "uz" ? "Barchasi" : "All"}
              </button>
              {tr.countries.map((c: string) => (
                <button
                  key={c}
                  onClick={() => setSelectedCountry(c)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    selectedCountry === c
                      ? "bg-blue-950 text-white"
                      : "bg-white/90 text-gray-800"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Degree Levels */}
          <div className="mt-10">
            <p className="text-white mb-5 font-semibold tracking-wide drop-shadow-md">{tr.degree}</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button
                onClick={() => setSelectedDegree("All")}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  selectedDegree === "All"
                    ? "bg-blue-950 text-white"
                    : "bg-white/90 text-gray-800"
                }`}
              >
                {currentLang === "ru" ? "Все" : currentLang === "uz" ? "Barchasi" : "All"}
              </button>
              {tr.degrees.map((d: string) => (
                <button
                  key={d}
                  onClick={() => setSelectedDegree(d)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    selectedDegree === d
                      ? "bg-blue-950 text-white"
                      : "bg-white/90 text-gray-800"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Advertisement Banner (Temporary Ad) */}
      <div className="relative w-full py-10 px-12 overflow-hidden">
      <div className="relative z-10 w-full min-h-[160px] rounded-[34px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6 md:px-10 py-6 border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=300&auto=format&fit=crop"
              alt="Study abroad"
              className="w-20 h-20 rounded-xl object-cover shadow-md"
            />

            <div>
              <span className="text-xs font-bold uppercase tracking-wide bg-[#12245a] text-[#d7e3ff] border border-[#233b7a] px-3 py-1 rounded-full">
                Sponsored
              </span>

              <h3 className="text-lg font-bold text-white mt-2">
                Study Abroad 2026 — Global Scholarships Available
              </h3>

              <p className="text-sm text-[#a3acc8] mt-1">
                Explore top universities worldwide and apply today.
              </p>
            </div>
          </div>

          <button className="bg-yellow-400 text-black px-7 py-3 rounded-xl font-semibold hover:bg-yellow-500 hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
            {currentLang === "ru" ? "Подробнее" : currentLang === "uz" ? "Batafsil" : "Learn More"}
          </button>

        </div>
      </div>

      {/* BROWSE BY OPPORTUNITY TYPE */}
      <section className="relative px-6 md:px-12 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
            {tr.browse}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Universities */}
            <div
              onClick={() => router.push("/universities")}
              className="relative overflow-hidden z-10 group rounded-[34px] p-8 md:p-9 cursor-pointer border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-[2px]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,120,255,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(64,95,180,0.12),transparent_42%)]"></div>
              <div className="pointer-events-none absolute inset-[1px] rounded-[32px] border border-white/5"></div>
              <div className="relative z-10 w-16 h-16 rounded-[20px] bg-[#1e3278] flex items-center justify-center mb-6 shadow-[0_12px_28px_rgba(16,36,92,0.35)]">
                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="white">
                  <path d="M12 4L3 8l9 4 9-4-9-4z" />
                  <path d="M6 9.5v3.2c0 2 3.2 3.5 6 3.5s6-1.5 6-3.5V9.5l-6 2.7-6-2.7z" />
                </svg>
              </div>
              <h3 className="relative z-10 text-[22px] font-bold text-white tracking-[-0.02em] drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
                {tr.opUniversities}
              </h3>
              <p className="relative z-10 mt-4 leading-relaxed text-[#a3acc8] text-[17px]">
                {tr.opUniversitiesDesc}
              </p>
              <div className="relative z-10 mt-6 font-semibold text-[18px] text-white group-hover:translate-x-1 transition">
                {tr.opUniversitiesCount}
              </div>
            </div>

            {/* Scholarships */}
            <div
              onClick={() => router.push("/scholarships")}
              className="relative overflow-hidden z-10 group rounded-[34px] p-8 md:p-9 cursor-pointer border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-[2px]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,120,255,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(64,95,180,0.12),transparent_42%)]"></div>
              <div className="pointer-events-none absolute inset-[1px] rounded-[32px] border border-white/5"></div>
              <div className="relative z-10 w-16 h-16 rounded-[20px] bg-[#e0aa00] flex items-center justify-center mb-6 shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
                  <circle cx="12" cy="12" r="10" fill="white" opacity="0.2" />
                  <path
                    d="M12 6v12M9.5 9.5c0-1 1-2 2.5-2s2.5 1 2.5 2-1 2-2.5 2-2.5 1-2.5 2 1 2 2.5 2 2.5-1 2.5-2"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="relative z-10 text-[22px] font-bold text-white tracking-[-0.02em] drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
                {tr.opScholarships}
              </h3>
              <p className="relative z-10 mt-4 leading-relaxed text-[#a3acc8] text-[17px]">
                {tr.opScholarshipsDesc}
              </p>
              <div className="relative z-10 mt-6 font-semibold text-[18px] text-white group-hover:translate-x-1 transition">
                {tr.opScholarshipsCount}
              </div>
            </div>

            {/* Internships */}
            <div
              onClick={() => router.push("/internships")}
              className="relative overflow-hidden z-10 group rounded-[34px] p-8 md:p-9 cursor-pointer border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-[2px]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,120,255,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(64,95,180,0.12),transparent_42%)]"></div>
              <div className="pointer-events-none absolute inset-[1px] rounded-[32px] border border-white/5"></div>
              <div className="relative z-10 w-16 h-16 rounded-[20px] bg-[#1e3278] flex items-center justify-center mb-6 shadow-[0_12px_28px_rgba(16,36,92,0.35)]">
                <svg viewBox="0 0 24 24" className="w-8 h-8" fill="white">
                  <rect x="4" y="7" width="16" height="10" rx="2" />
                  <path d="M9 7V5h6v2" />
                </svg>
              </div>
              <h3 className="relative z-10 text-[22px] font-bold text-white tracking-[-0.02em] drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
                {tr.opInternships}
              </h3>
              <p className="relative z-10 mt-4 leading-relaxed text-[#a3acc8] text-[17px]">
                {tr.opInternshipsDesc}
              </p>
              <div className="relative z-10 mt-6 font-semibold text-[18px] text-white group-hover:translate-x-1 transition">
                {tr.opInternshipsCount}
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* FEATURED OPPORTUNITIES */}
      <section className="relative px-10 pb-24 overflow-hidden">
        {darkMode && (
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none"></div>
        )}
        <div className="relative z-10">
        <div className="mb-12 mt-10">
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4"></div>

          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-bold text-white drop-shadow-[0_6px_25px_rgba(0,0,0,0.6)]">
              {tr.featured}
            </h2>

            <button
              onClick={() => {
                if (!isRegistered) {
                  setShowAuth(true);
                } else {
                  router.push("/universities");
                }
              }}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all duration-300 shadow-sm ${
                darkMode
                  ? "bg-gray-800 text-white hover:bg-gray-700"
                  : "bg-blue-950 text-white hover:bg-blue-900"
              }`}
            >
              {tr.viewAll}
            </button>
          </div>
        </div>

        {/* Advertisement Banner */}
        <div className="w-full mb-10">
          <div className="w-full min-h-[120px] rounded-[34px] border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6 md:px-10 py-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=300&auto=format&fit=crop"
                alt="MIT campus"
                className="w-20 h-20 rounded-xl object-cover shadow-md"
              />

              <div>
                <span className="text-xs font-bold uppercase tracking-wide bg-[#12245a] text-[#d7e3ff] border border-[#233b7a] px-3 py-1 rounded-full">
                  Sponsored
                </span>

                <h3 className="text-xl font-bold text-white mt-2">
                  Study at MIT — Top Engineering Programs
                </h3>

                <p className="text-sm text-[#a3acc8] mt-1">
                  Apply now for international students • Scholarships available
                </p>
              </div>
            </div>

            <button className="bg-yellow-400 text-black px-7 py-3 rounded-xl font-semibold hover:bg-yellow-500 hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.25)]">
              {currentLang === "ru" ? "Подробнее" : currentLang === "uz" ? "Batafsil" : "Learn More"}
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">

          {loading ? (
            <p className="text-center col-span-3">Loading...</p>
          ) : (
            filteredItems.slice(0, 10).map((item, index) => (
            <div
              key={item.id || item.title}
              onClick={() => {
                if (!isRegistered) {
                  setShowAuth(true);
                } else if (item.id) {
                  router.push(`/universities/${item.id}`);
                }
              }}
              className="relative group overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-[2px] rounded-[34px] border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_24px_80px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(90,120,255,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(64,95,180,0.12),transparent_42%)]"></div>
              <div className="pointer-events-none absolute inset-[1px] rounded-[32px] border border-white/5"></div>
              <button className="absolute top-5 right-5 z-20 rounded-full border w-8 h-8 flex items-center justify-center bg-[rgba(8,14,34,0.92)] backdrop-blur-md">
                <span className="text-[10px] leading-none">♡</span>
              </button>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between min-h-[220px]">
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div>
                        <p className="text-[15px] font-medium tracking-tight text-[#7f89ac]">
                          {item.degree || (item.type === "University" ? "Bachelor" : tr.typeScholarship)}
                          {item.attendance ? ` / ${item.attendance}` : " / Full-time"}
                          {item.type === "University" ? " / On Campus" : ""}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-start gap-4 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                      <div className={`w-14 h-14 rounded-xl border overflow-hidden flex items-center justify-center p-2 shadow-[0_10px_35px_rgba(0,0,0,0.20)] ${
                        darkMode ? "bg-gray-800 border-gray-700" : "bg-[rgba(255,255,255,0.92)] border-[#d7dced]"
                      }`}>
                        <img
                          src={
                            item.logo ||
                            item.image ||
                            `https://placehold.co/120x120?text=${encodeURIComponent(item.title.charAt(0))}`
                          }
                          alt={`${item.title} logo`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            target.src = `https://placehold.co/120x120?text=${encodeURIComponent(item.title.charAt(0))}`;
                          }}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[22px] leading-[1.2] text-white tracking-[-0.02em]">
                          {item.title}
                          {item.ranking ? (
                            <span className="ml-2 text-sm font-semibold text-amber-500">★ {item.ranking}</span>
                          ) : null}
                        </p>
                        <p className="mt-1 text-base text-[#a3acc8]">
                          {item.location}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.ranking && (
                            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#12245a] text-[#d7e3ff] border border-[#233b7a]">
                              {tr.ranking}: {item.ranking}
                            </span>
                          )}
                          {item.ielts && (
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              darkMode ? "bg-blue-900/40 text-blue-200" : "bg-[#142d63] text-[#dce7ff] border border-[#274487]"
                            }`}>
                              IELTS {item.ielts}
                            </span>
                          )}
                          {item.languageOfStudy && (
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              darkMode ? "bg-emerald-900/40 text-emerald-200" : "bg-[#eef7ef] text-[#157057] border border-[#cfe7d5]"
                            }`}>
                              {item.languageOfStudy}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto pt-8 flex items-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isRegistered) {
                          setShowAuth(true);
                        } else if (item.id) {
                          router.push(`/universities/${item.id}`);
                        }
                      }}
                      className="text-lg font-medium text-white hover:text-gray-300 transition"
                    >
                      {tr.viewProgramInfo}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isRegistered) {
                          setShowAuth(true);
                          return;
                        }
                        if (item.website) {
                          window.open(item.website, "_blank");
                        }
                      }}
                      className="bg-yellow-400 text-black text-sm px-6 py-3 rounded-xl font-semibold hover:bg-yellow-500 hover:shadow-xl transition-all duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
                    >
                      {tr.apply}
                    </button>
                  </div>
                </div>
                <div className="relative flex w-full md:w-[280px] flex-col items-start md:items-end justify-start text-left md:text-right px-6 md:px-8 pt-6 md:pt-4 pb-7 border-t md:border-t-0 md:border-l border-[#22386f] bg-[linear-gradient(180deg,rgba(11,20,51,0.72)_0%,rgba(8,16,38,0.52)_100%)]">
                  <div className="w-full flex justify-end">
                    <div className="text-right">
                      <p className="text-[20px] md:text-[24px] font-extrabold text-white tracking-[-0.02em]">
                        {item.price ? `${convertPrice(item.price)} / ${tr.yearSuffix}` : "—"}
                      </p>
                      <p className="text-xl font-bold text-white">
                        {getStudyDuration(item.duration)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex justify-end items-end gap-4 mt-10">
                    {item.type === "University" && (
                      <span className={`text-sm ${darkMode ? "text-gray-400" : "text-[#7f89ac]"}`}>
                        {tr.featuredSmall}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            ))
          )}

        </div>
        </div>
      </section>
    {/* FOOTER */}
    <footer className="relative mt-0 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0b1020]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>


      <div className="relative text-white px-10 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-yellow-400">
              {tr.footerAbout}
            </h3>

            <p className="text-sm opacity-80 max-w-[420px] leading-relaxed text-gray-400">
              {currentLang === "ru"
                ? "EduGlobal — международная платформа для поиска университетов, стипендий и стажировок."
                : currentLang === "uz"
                ? "EduGlobal — global universitet va grant platformasi."
                : "EduGlobal is a global platform for universities, scholarships and opportunities."}
            </p>

            <button
              onClick={() => window.location.href = "mailto:contact@eduglobal.com"}
              className="mt-6 px-6 py-3 rounded-xl bg-white/10 text-white border border-white/10 backdrop-blur-xl hover:bg-white/20 transition"
            >
              {currentLang === "ru" ? "Связаться" : currentLang === "uz" ? "Bog‘lanish" : "Contact"}
            </button>
          </div>

          {/* Social */}
          <div>
            <p className="mb-4 font-semibold text-yellow-400">
              {tr.footerFollow}
            </p>

            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17" cy="7" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 text-center text-gray-500 text-sm">
          © 2026 EduGlobal. All rights reserved.
        </div>
      </div>
    </footer>

    {/* AUTH MODAL */}
    {showAuth && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className={`rounded-2xl p-10 w-full max-w-md shadow-2xl transition-all duration-500 ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}>
          <h3 className={`text-3xl font-extrabold mb-3 ${darkMode ? "text-white" : "text-black"}`}>
            {tr.authTitle}
          </h3>

          <p className="text-gray-500 mb-8 text-base leading-relaxed">
            {tr.authDesc}
          </p>

          <button
            onClick={async () => {
              await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                  redirectTo: window.location.origin,
                },
              });
            }}
            className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 hover:bg-gray-100 transition font-medium text-base"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
            />
            Continue with Google
          </button>
        </div>
      </div>
    )}
      </div>

      {/* AI BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setShowAI(true)}
          className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:scale-110 transition-all duration-300"
        >
          <svg viewBox="0 0 160 160" className="w-[80%] h-[80%]" aria-hidden="true">
            {/* yellow halo behind owl */}
            <circle cx="80" cy="58" r="34" fill="#facc15" />

            {/* graduation cap */}
            <polygon points="40,50 80,30 120,50 80,70" fill="#172554" />
            <rect x="72" y="70" width="16" height="8" fill="#172554" />
            <line x1="120" y1="50" x2="134" y2="63" stroke="#172554" strokeWidth="3" />

            {/* owl body */}
            <ellipse cx="80" cy="94" rx="44" ry="46" fill="#172554" />
            <ellipse cx="42" cy="97" rx="16" ry="24" fill="#172554" />
            <ellipse cx="118" cy="97" rx="16" ry="24" fill="#172554" />

            {/* eyes */}
            <circle cx="65" cy="78" r="18" fill="white" />
            <circle cx="95" cy="78" r="18" fill="white" />
            <circle cx="65" cy="78" r="8" fill="black" />
            <circle cx="95" cy="78" r="8" fill="black" />

            {/* beak */}
            <polygon points="80,90 70,106 90,106" fill="white" />

            {/* books */}
            <rect x="42" y="136" width="76" height="9" rx="3" fill="#172554" />
            <rect x="50" y="146" width="60" height="6" rx="2" fill="white" />
          </svg>
        </button>
      </div>

      {showAI && (
        <div className="fixed bottom-24 right-6 w-[360px] h-[520px] z-50 rounded-[28px] border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#27345f]">
            <span className="font-semibold text-white">{tr.aiTitle}</span>
            <button
              onClick={() => setShowAI(false)}
              className="text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>
          {/* Messages */}
          <div className="flex-1 p-5 overflow-y-auto text-sm text-gray-300 space-y-3">
            {messages.length === 0 && <div>{tr.aiIntro}</div>}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`px-4 py-2 rounded-xl max-w-[80%] ${
                  msg.role === "user"
                    ? "ml-auto bg-yellow-400 text-black"
                    : "bg-white/10 text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          {/* Input */}
          <div className="p-4 border-t border-[#27345f]">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={currentLang === "ru" ? "Спроси AI..." : currentLang === "uz" ? "AI ga yozing..." : "Ask AI..."}
                className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-yellow-400"
              />
              <button
                onClick={async () => {
                  if (!input.trim()) return;

                  const userText = input;

                  const userMsg = { role: "user", text: userText };

                  setMessages((prev) => [...prev, userMsg]);
                  setInput("");

                  try {
                    const res = await fetch("/api/chat", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({ message: userText, lang: currentLang }),
                    });

                    const data = await res.json();

                    const aiMsg = {
                      role: "ai",
                      text: data.reply || "Error",
                    };

                    setMessages((prev) => [...prev, aiMsg]);
                  } catch (err) {
                    setMessages((prev) => [
                      ...prev,
                      {
                        role: "ai",
                        text: "Error connecting to AI",
                      },
                    ]);
                  }
                }}
                className="px-4 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-500"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}