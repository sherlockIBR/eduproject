 "use client";


import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import { supabase } from "../lib/supabase";
import AIChat from "../AIChat";

interface University {
  id?: string;
  title: string;
  location: string;
  image?: string;
  price?: number | null;
  ranking?: number | null;
  students?: number | null;
  languageOfStudy?: string | null;
  ielts?: number | null;
  sat?: number | null;
  budget?: number | null;
  degree?: string | null;
}

export default function UniversitiesPage() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [countryFilter, setCountryFilter] = useState("");
  const [ieltsFilter, setIeltsFilter] = useState("");
  const [satFilter, setSatFilter] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("");
  const [languageFilter, setLanguageFilter] = useState("");
  const [rankingFilter, setRankingFilter] = useState("");
  const [countries, setCountries] = useState<string[]>([]);
  const [countrySearch, setCountrySearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [total, setTotal] = useState(0);
  const { language, setLanguage } = useLanguage();
  const lang = language?.toUpperCase();
  const router = useRouter();
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");

  const getCountryName = (country: string) => {
    if (!country) return country;

    try {
      // If the database returns a country code like "US", "JP", etc.
      if (/^[A-Z]{2}$/.test(country)) {
        const display = new Intl.DisplayNames(
          [lang === "RU" ? "ru" : lang === "UZ" ? "uz" : "en"],
          { type: "region" }
        );
        const name = display.of(country);
        if (name) return name;
      }
      if (lang === "RU") {
        const display = new Intl.DisplayNames(["ru"], { type: "region" });

        const codeMap: Record<string, string> = {
          "United States": "US",
          "United Kingdom": "GB",
          Japan: "JP",
          Poland: "PL",
          Spain: "ES",
          Turkey: "TR",
          Norway: "NO",
          Philippines: "PH",
          Iceland: "IS",
          Kenya: "KE",
          Malaysia: "MY",
          Indonesia: "ID",
          India: "IN",
          China: "CN",
          Brazil: "BR",
          Argentina: "AR",
          Armenia: "AM",
          Azerbaijan: "AZ",
          Bangladesh: "BD",
          Angola: "AO",
          Canada: "CA",
          France: "FR",
          Germany: "DE",
          Italy: "IT",
          Australia: "AU",
          Uzbekistan: "UZ"
        };

        const code = codeMap[country];
        return code ? display.of(code) || country : country;
      }

      if (lang === "UZ") {
        const uzMap: Record<string,string> = {
          "United States": "AQSh",
          "United Kingdom": "Buyuk Britaniya",
          Germany: "Germaniya",
          Australia: "Avstraliya",
          Uzbekistan: "O'zbekiston",
          Japan: "Yaponiya",
          France: "Fransiya",
          Italy: "Italiya",
          Spain: "Ispaniya",
          Canada: "Kanada",
          Angola: "Angola",
          Argentina: "Argentina",
          Armenia: "Armaniston",
          Azerbaijan: "Ozarbayjon",
          Bangladesh: "Bangladesh",
          Brazil: "Braziliya",
          China: "Xitoy",
          India: "Hindiston",
          Indonesia: "Indoneziya",
          Ireland: "Irlandiya",
          Israel: "Isroil",
          Kenya: "Keniya",
          Malaysia: "Malayziya",
          Poland: "Polsha",
          Thailand: "Tailand",
          Turkey: "Turkiya"
        };

        return uzMap[country] || country;
      }

      return country;
    } catch {
      return country;
    }
  };

  useEffect(() => {
    const fetchCountries = async () => {
      const { data } = await supabase
        .from("universities")
        .select("location");

      if (data) {
        const normalized = data
          .map((u: any) => {
            let loc = (u.location || "").replace(/\s+/g, " ").trim();
            if (!loc) return null;

            // convert codes like "US", "JP" to full country names
            if (/^[A-Z]{2}$/.test(loc)) {
              const display = new Intl.DisplayNames(["en"], { type: "region" });
              loc = display.of(loc) || loc;
            }

            // unify different variants of the same country
            if (
              loc === "United States" ||
              loc === "United States of America" ||
              loc === "USA"
            ) {
              loc = "United States";
            }

            if (
              loc === "United Kingdom" ||
              loc === "Great Britain" ||
              loc === "UK"
            ) {
              loc = "United Kingdom";
            }

            return loc;
          })
          .filter(Boolean);

        const map = new Map<string, string>();
        normalized.forEach((c: string) => {
          const key = c.toLowerCase().trim();
          if (!map.has(key)) map.set(key, c);
        });
        const unique = Array.from(map.values()).sort();
        setCountries(unique);
      }
    };

    fetchCountries();
  }, []);

  const t = {
    title:
      lang === "RU"
        ? "Все университеты"
        : lang === "UZ"
        ? "Barcha universitetlar"
        : "All Universities",

    back:
      lang === "RU"
        ? "Назад"
        : lang === "UZ"
        ? "Orqaga"
        : "Back",

    search:
      lang === "RU"
        ? "Поиск университетов..."
        : lang === "UZ"
        ? "Universitetlarni qidirish..."
        : "Search universities...",

    loading:
      lang === "RU"
        ? "Загрузка..."
        : lang === "UZ"
        ? "Yuklanmoqda..."
        : "Loading...",
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      // Always start by loading universities, ensure stable ordering for pagination
      let query = supabase
        .from("universities")
        .select("*", { count: "exact" })
        .order("title", { ascending: true });

      // Apply search only if user typed something
      if (search && search.trim().length > 0) {
        query = query.or(`title.ilike.%${search}%,location.ilike.%${search}%`);
      }

      // Apply country filter only if selected
      if (countryFilter && countryFilter.length > 0) {
        query = query.ilike("location", `%${countryFilter}%`);
      }

      // Apply IELTS filter
      if (ieltsFilter && ieltsFilter !== "") {
        query = query.gte("ielts", Number(ieltsFilter));
      }

      // Apply SAT filter
      if (satFilter && satFilter !== "") {
        query = query.gte("sat", Number(satFilter));
      }

      // Apply Tuition / budget filter
      if (budgetFilter && budgetFilter !== "") {
        query = query.lte("price", Number(budgetFilter));
      }

      // Apply Degree filter
      if (degreeFilter && degreeFilter !== "") {
        query = query.eq("degree", degreeFilter);
      }

      // Apply Language filter
      if (languageFilter && languageFilter !== "") {
        query = query.ilike("languageOfStudy", languageFilter);
      }

      // Apply Ranking filters
      if (rankingFilter === "top100") {
        query = query.not("ranking", "is", null).lte("ranking", 100);
      }

      if (rankingFilter === "top500") {
        query = query.not("ranking", "is", null).lte("ranking", 500);
      }

      // Use .range to strictly limit results per page (pagination)
      let { data, error, count } = await query.range(from, to);
      console.log("Supabase universities query result:", { data, error, count });

      if (error) {
        console.error("Supabase error:", error);
      }

      // Ensure array exists
      if (!data) data = [];
      console.log("Universities after fallback:", data);

      setUniversities(data);
      setTotal(count ?? 0);

      setLoading(false);
    };

    fetchData();
  }, [page, search, countryFilter, ieltsFilter, satFilter, budgetFilter, degreeFilter, languageFilter, rankingFilter]);

  return (
    <>

      <main className="relative min-h-screen bg-[#0b1020] px-10 pt-0 pb-0 text-white">
      {/* Unified background (grid + glow) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* vertical grid lines */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        {/* horizontal grid lines without the very top line */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,transparent_2px,black_2px,black_100%)] [mask-image:linear-gradient(to_bottom,transparent_0,transparent_2px,black_2px,black_100%)]"></div>
      </div>

      <div className="relative z-10">
        {/* NAVBAR */}
        <nav className="relative z-50 px-0 md:px-2 py-4 md:py-6 flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8">
          <div className="flex items-center gap-4 shrink-0">
            <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 160" className="w-20 h-20 md:w-24 md:h-24">
                <polygon points="40,50 80,30 120,50 80,70" fill="#172554" />
                <rect x="72" y="70" width="16" height="10" fill="#172554" />
                <line x1="120" y1="50" x2="135" y2="65" stroke="#172554" strokeWidth="3" />
                <ellipse cx="80" cy="90" rx="45" ry="50" fill="#172554" />
                <ellipse cx="40" cy="95" rx="18" ry="28" fill="#172554" />
                <ellipse cx="120" cy="95" rx="18" ry="28" fill="#172554" />
                <circle cx="65" cy="75" r="18" fill="white" />
                <circle cx="95" cy="75" r="18" fill="white" />
                <circle cx="65" cy="75" r="8" fill="black" />
                <circle cx="95" cy="75" r="8" fill="black" />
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
                <polygon points="80,88 70,105 90,105" fill="#dc2626" />
                <rect x="40" y="135" width="80" height="10" fill="#172554" rx="3" />
                <rect x="50" y="145" width="60" height="6" fill="white" rx="2" />
              </svg>
            </div>

            <span className="text-2xl md:text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
              EduGlobal
            </span>
          </div>

          <div className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8 ml-auto w-full md:w-auto md:flex-1 md:justify-end">
            <div className="relative shrink-0 md:mr-8">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="rounded-full px-4 py-2 flex items-center justify-center text-sm font-semibold bg-white/10 backdrop-blur-xl border border-white/10 text-white hover:bg-white/20 transition"
              >
                {(language || "en").toUpperCase()} ▾
              </button>

              {showLangMenu && (
                <div className="absolute left-0 mt-2 w-56 max-h-80 overflow-y-auto rounded-2xl shadow-lg z-50 bg-[#20263d] border border-white/10 text-white">
                  {[
                    { code: "en", label: "English" },
                    { code: "ru", label: "Русский" },
                    { code: "uz", label: "O'zbek" }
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
            <div className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)] text-white transition-all duration-500 shrink-0 max-w-full overflow-hidden">
              <button
                onClick={() => router.push("/")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Главная" : lang === "UZ" ? "Bosh sahifa" : "Home"}
              </button>

              <button
                onClick={() => router.push("/universities")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Университеты" : lang === "UZ" ? "Universitetlar" : "Universities"}
              </button>

              <button
                onClick={() => router.push("/scholarships")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Стипендии" : lang === "UZ" ? "Grantlar" : "Scholarships"}
              </button>

              <button
                onClick={() => router.push("/internships")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Стажировки" : lang === "UZ" ? "Amaliyot" : "Internships"}
              </button>

              <button
                onClick={() => router.push("/news")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Новости" : lang === "UZ" ? "Yangiliklar" : "News"}
              </button>

              <button
                onClick={() => router.push("/favorites")}
                className="group relative text-white font-medium text-base transition after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {lang === "RU" ? "Избранное" : lang === "UZ" ? "Sevimlilar" : "Favorites"}
              </button>
            </div>
          </div>

        </nav>

        {/* TOP LEFT LOGO */}
        <div className="h-0"></div>
        <div className="flex justify-between items-center mb-12 mt-0">
          <div>
            <h1 className="text-4xl font-bold text-white">{t.title}</h1>
            <p className="text-[#a3acc8] mt-3 text-lg">
              {lang === "RU"
                ? "Найдите лучшие университеты по всему миру для обучения за рубежом"
                : lang === "UZ"
                ? "Chet elda o‘qish uchun dunyoning eng yaxshi universitetlarini toping"
                : "Find the best universities around the world to study abroad"}
            </p>
          </div>
        </div>

      <div className="mb-10 flex flex-wrap items-center gap-4 relative z-0">
        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="flex-1 min-w-[250px] max-w-md px-4 py-3 border rounded-xl bg-gray-50 text-gray-900 placeholder:text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-3 items-center relative z-10">
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder={
              lang === "RU"
                ? "Поиск страны..."
                : lang === "UZ"
                ? "Davlat qidirish..."
                : "Search country..."
            }
            value={countrySearch}
            onChange={(e) => setCountrySearch(e.target.value)}
            className="px-4 py-2 border rounded-xl bg-white shadow-sm text-gray-900 placeholder:text-gray-900"
          />

          <div className="relative w-[260px]">
            <button
              onClick={() => setShowCountryDropdown((v) => !v)}
              className="w-full px-4 py-2 border rounded-xl bg-white shadow-sm text-left text-gray-900"
            >
              {countryFilter
                ? getCountryName(countryFilter)
                : lang === "RU"
                ? "Выбрать страну"
                : lang === "UZ"
                ? "Davlatni tanlang"
                : "Choose country"}
            </button>

            {showCountryDropdown && (
              <div className="absolute z-30 mt-2 w-full max-h-64 overflow-y-auto bg-white border rounded-xl shadow-lg">
                <div
                  onClick={() => {
                    setCountryFilter("");
                    setShowCountryDropdown(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {lang === "RU"
                    ? "Все страны"
                    : lang === "UZ"
                    ? "Barcha davlatlar"
                    : "All countries"}
                </div>

                {countries
                  .filter((c) =>
                    c.toLowerCase().includes(countrySearch.toLowerCase())
                  )
                  .map((country) => (
                    <div
                      key={country}
                      onClick={() => {
                        setPage(1);
                        setCountryFilter(country);
                        setShowCountryDropdown(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {getCountryName(country)}
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">

          <div className="flex gap-3 flex-wrap items-center">
            <input
              type="number"
              step="0.5"
              placeholder={lang === "RU" ? "IELTS балл" : lang === "UZ" ? "IELTS ball" : "IELTS score"}
              value={ieltsFilter}
              onChange={(e) => {
                setPage(1);
                setIeltsFilter(e.target.value);
              }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] text-gray-900 placeholder:text-gray-900"
            />

            <input
              type="number"
              step="10"
              placeholder={lang === "RU" ? "SAT балл" : lang === "UZ" ? "SAT ball" : "SAT score"}
              value={satFilter}
              onChange={(e) => {
                setPage(1);
                setSatFilter(e.target.value);
              }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] text-gray-900 placeholder:text-gray-900"
            />

            <input
              type="number"
              placeholder={lang === "RU" ? "Макс. стоимость" : lang === "UZ" ? "Maks. narx" : "Max Tuition"}
              value={budgetFilter}
              onChange={(e) => {
                setPage(1);
                setBudgetFilter(e.target.value);
              }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] text-gray-900 placeholder:text-gray-900"
            />
          </div>

          <div className="flex gap-3 flex-wrap">
            <select
              value={degreeFilter}
              onChange={(e)=>{ setPage(1); setDegreeFilter(e.target.value); }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] appearance-none text-gray-900">
              <option value="">{lang === "RU" ? "Степень" : lang === "UZ" ? "Daraja" : "Degree"}</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Master">Master</option>
              <option value="PhD">PhD</option>
            </select>

            <select
              value={languageFilter}
              onChange={(e)=>{ setPage(1); setLanguageFilter(e.target.value); }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] appearance-none text-gray-900">
              <option value="">{lang === "RU" ? "Язык обучения" : lang === "UZ" ? "Ta'lim tili" : "Language"}</option>
              <option value="English">English</option>
              <option value="German">German</option>
              <option value="French">French</option>
              <option value="Spanish">Spanish</option>
            </select>

            <select
              value={rankingFilter}
              onChange={(e)=>{ setPage(1); setRankingFilter(e.target.value); }}
              className="px-4 py-2 border rounded-xl bg-white shadow-sm w-[160px] appearance-none text-gray-900">
              <option value="">{lang === "RU" ? "Рейтинг" : lang === "UZ" ? "Reyting" : "Ranking"}</option>
              <option value="top100">Top 100</option>
              <option value="top500">Top 500</option>
            </select>

            <button
              onClick={() => {
                setPage(1);
                setCountryFilter("");
                setCountrySearch("");
                setIeltsFilter("");
                setSatFilter("");
                setBudgetFilter("");
                setDegreeFilter("");
                setLanguageFilter("");
                setRankingFilter("");
              }}
              className="px-3 py-1.5 border border-red-500 rounded-xl bg-red-500 text-white hover:bg-red-600 shadow-sm text-sm transition"
            >
              {lang === "RU" ? "Очистить" : lang === "UZ" ? "Tozalash" : "Reset"}
            </button>
        </div>


      </div>
      </div>

      <div className="mt-4 w-full">


      <p className="relative z-10 text-gray-600 mb-4 max-w-[1100px] mx-auto">
        {lang === "RU"
          ? `Найдено университетов: ${total}`
          : lang === "UZ"
          ? `Topilgan universitetlar: ${total}`
          : `Universities found: ${total}`}
      </p>
      {loading ? (
        <p>{t.loading}</p>
      ) : (
        <div className="relative z-0 flex flex-col gap-6 max-w-[1100px] mx-auto">
          {universities.map((uni) => (
            <div
              key={uni.id}
              onClick={() => router.push(`/universities/${uni.id}`)}
              className="relative w-full rounded-[34px] border border-[#27345f] bg-[linear-gradient(180deg,rgba(10,18,46,0.98)_0%,rgba(9,17,40,0.98)_100%)] hover:-translate-y-[2px] transition-all duration-300 cursor-pointer overflow-hidden"
            >

              <div className="relative z-10 p-6 flex items-center justify-between text-white">
                
                {/* LEFT */}
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center overflow-hidden">
                    <img
                      src={uni.image || "/fallback.jpg"}
                      alt={uni.title}
                      onError={(e)=>{
                        const target = e.currentTarget as HTMLImageElement;
                        target.src="/fallback.jpg";
                      }}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-[#a3acc8]">
                      Bachelor / Full‑time / On Campus
                    </p>

                    <h2 className="text-xl font-bold flex items-center gap-2">
                      {uni.title}
                      {uni.ranking && (
                        <span className="text-yellow-400 text-sm">⭐ {uni.ranking}</span>
                      )}
                    </h2>

                    <p className="text-[#a3acc8] text-sm">
                      {getCountryName(uni.location)}
                    </p>

                    <div className="flex gap-2 mt-2 flex-wrap">
                      {uni.ranking && (
                        <span className="bg-white/5 border border-white/10 text-xs px-3 py-1 rounded-full">
                          {lang === "RU" ? `Рейтинг: ${uni.ranking}` : lang === "UZ" ? `Reyting: ${uni.ranking}` : `Ranking: ${uni.ranking}`}
                        </span>
                      )}

                      {uni.languageOfStudy && (
                        <span className="bg-green-500/10 text-green-300 text-xs px-3 py-1 rounded-full">
                          {uni.languageOfStudy}
                        </span>
                      )}

                      {uni.ielts && (
                        <span className="bg-blue-500/10 text-blue-300 text-xs px-3 py-1 rounded-full">
                          IELTS {uni.ielts}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-4 mt-4">
                      <button
                        onClick={(e)=>{
                          e.stopPropagation();
                          router.push(`/universities/${uni.id}`);
                        }}
                        className="text-yellow-400 font-medium hover:underline"
                      >
                        {lang === "RU" ? "Смотреть программу" : lang === "UZ" ? "Dasturni ko‘rish" : "View program"}
                      </button>

                      <button
                        onClick={(e)=>{
                          e.stopPropagation();
                          router.push(`/universities/${uni.id}`);
                        }}
                        className="bg-yellow-400 text-black px-4 py-2 rounded-xl hover:bg-yellow-300 transition font-semibold"
                      >
                        {lang === "RU" ? "Подать заявку" : lang === "UZ" ? "Ariza yuborish" : "Apply"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="text-right min-w-[180px] border-l border-white/10 pl-6 ml-6">
                  <p className="text-2xl font-bold">
                    {uni.price ? `$${uni.price.toLocaleString()}` : "—"}
                  </p>
                  <p className="text-sm text-[#a3acc8]">
                    {lang === "RU" ? "в год" : lang === "UZ" ? "yiliga" : "per year"}
                  </p>

                  <p className="text-xs text-yellow-400 mt-6">
                    {lang === "RU" ? "Рекомендуем" : lang === "UZ" ? "Tavsiya etiladi" : "Recommended"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="w-full flex justify-center items-center gap-4 mt-12">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 transition"
        >
          {lang === "RU" ? "Назад" : lang === "UZ" ? "Oldingi" : "Prev"}
        </button>

        <span className="px-4 py-2">
          {lang === "RU"
            ? `Страница ${page} / ${Math.ceil(total / pageSize) || 1}`
            : lang === "UZ"
            ? `Sahifa ${page} / ${Math.ceil(total / pageSize) || 1}`
            : `Page ${page} / ${Math.ceil(total / pageSize) || 1}`}
        </span>

        <button
          disabled={page >= Math.ceil(total / pageSize)}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 transition"
        >
          {lang === "RU" ? "Далее" : lang === "UZ" ? "Keyingi" : "Next"}
        </button>
      </div>
      </div>

      </div>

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
                {lang === "RU" ? "О EduGlobal" : lang === "UZ" ? "EduGlobal haqida" : "About EduGlobal"}
              </h3>

              <p className="text-sm opacity-80 max-w-[420px] leading-relaxed text-gray-400">
                {lang === "RU"
                  ? "EduGlobal — международная платформа для поиска университетов, стипендий и стажировок."
                  : lang === "UZ"
                  ? "EduGlobal — universitetlar, grantlar va imkoniyatlarni topish uchun global platforma."
                  : "EduGlobal is a global platform for universities, scholarships and opportunities."}
              </p>

              <button
                onClick={() => window.location.href = "mailto:contact@eduglobal.com"}
                className="mt-6 px-6 py-3 rounded-xl bg-white/10 text-white border border-white/10 backdrop-blur-xl hover:bg-white/20 transition"
              >
                {lang === "RU" ? "Связаться" : lang === "UZ" ? "Bog‘lanish" : "Contact"}
              </button>
            </div>

            {/* Social */}
            <div>
              <p className="mb-4 font-semibold text-yellow-400">
                {lang === "RU" ? "Мы в соцсетях" : lang === "UZ" ? "Ijtimoiy tarmoqlar" : "Follow us"}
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
        {/* AI BUTTON */}
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setShowAI(true)}
            className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:scale-110 transition-all duration-300"
          >
            <img src="/logo.png" alt="AI" className="w-8 h-8 object-contain" />
          </button>
        </div>

        {/* AI CHAT */}
        {showAI && (
          <div className="fixed bottom-24 right-6 w-[360px] h-[520px] z-50 rounded-[28px] border border-[#27345f] bg-[#0b1020] shadow-[0_30px_100px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#27345f]">
              <span className="font-semibold text-white">EduGlobal AI</span>
              <button onClick={() => setShowAI(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-5 overflow-y-auto text-sm text-gray-300 space-y-3">
              {messages.length === 0 && (
                <div>AI поможет подобрать университет под твой бюджет и IELTS 🚀</div>
              )}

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
                  placeholder="Спроси AI..."
                  className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none"
                />
                <button
                  onClick={async () => {
                    if (!input.trim()) return;

                    const userText = input;
                    setMessages((prev) => [...prev, { role: "user", text: userText }]);
                    setInput("");

                    try {
                      const res = await fetch("/api/chat", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ message: userText }),
                      });

                      const data = await res.json();

                      setMessages((prev) => [
                        ...prev,
                        { role: "ai", text: data.reply || "Error" },
                      ]);
                    } catch {
                      setMessages((prev) => [
                        ...prev,
                        { role: "ai", text: "Error connecting to AI" },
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
    </>
  );
}