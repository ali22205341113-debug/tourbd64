"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import districtsRaw from "@/data/districts.json";

const ALL_DISTRICTS: any[] = districtsRaw as any[];

const DIVISION_THEMES: Record<string, { gradient: string; accent: string }> = {
  "ঢাকা বিভাগ": { gradient: "from-teal-600 to-emerald-700", accent: "text-teal-700" },
  "চট্টগ্রাম বিভাগ": { gradient: "from-sky-600 to-blue-700", accent: "text-sky-700" },
  "খুলনা বিভাগ": { gradient: "from-emerald-600 to-green-700", accent: "text-emerald-700" },
  "রাজশাহী বিভাগ": { gradient: "from-amber-600 to-orange-700", accent: "text-amber-700" },
  "সিলেট বিভাগ": { gradient: "from-cyan-600 to-teal-700", accent: "text-cyan-700" },
  "রংপুর বিভাগ": { gradient: "from-indigo-600 to-violet-700", accent: "text-indigo-700" },
  "বরিশাল বিভাগ": { gradient: "from-blue-600 to-cyan-700", accent: "text-blue-700" },
  "ময়মনসিংহ বিভাগ": { gradient: "from-lime-600 to-emerald-700", accent: "text-lime-700" },
};

const DEFAULT_THEME = { gradient: "from-teal-600 to-emerald-700", accent: "text-teal-700" };

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [divFilter, setDivFilter] = useState("ALL");
  const [selectedDistrictId, setSelectedDistrictId] = useState<number | null>(null);
  const [catFilter, setCatFilter] = useState("ALL");
  const [q, setQ] = useState("");
  const [showImages, setShowImages] = useState(false);

  const divisions = useMemo(() => {
    const m = new Map<string, { bn: string; en: string; count: number }>();
    ALL_DISTRICTS.forEach((d) => {
      const prev = m.get(d.division_bn);
      m.set(d.division_bn, {
        bn: d.division_bn,
        en: d.division_en,
        count: (prev?.count || 0) + 1,
      });
    });
    return Array.from(m.values());
  }, []);

  const filteredDistricts = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ALL_DISTRICTS.filter((d) => {
      const okDiv = divFilter === "ALL" || d.division_bn === divFilter;
      if (!s) return okDiv;
      const hit =
        d.district_bn.toLowerCase().includes(s) ||
        d.district_en.toLowerCase().includes(s) ||
        (d.famous_local_food || "").toLowerCase().includes(s) ||
        (d.spots || []).some(
          (x: any) =>
            x.name_bn.toLowerCase().includes(s) ||
            x.name_en.toLowerCase().includes(s) ||
            (x.category || "").toLowerCase().includes(s)
        ) ||
        (d.hotels || []).some((h: any) => h.name.toLowerCase().includes(s));
      return okDiv && hit;
    });
  }, [divFilter, q]);

  const active = useMemo(
    () => (selectedDistrictId ? ALL_DISTRICTS.find((d) => d.district_id === selectedDistrictId) || null : null),
    [selectedDistrictId]
  );

  const districtCategories = useMemo(() => {
    if (!active) return [];
    const set = new Set<string>();
    (active.spots || []).forEach((s: any) => s.category && set.add(s.category));
    return Array.from(set);
  }, [active]);

  const spots = useMemo(() => {
    if (!active) return [];
    const s = q.trim().toLowerCase();
    return (active.spots || []).filter((x: any) => {
      const okCat = catFilter === "ALL" || x.category === catFilter;
      if (!s) return okCat;
      return (
        okCat &&
        (x.name_bn.toLowerCase().includes(s) ||
          x.name_en.toLowerCase().includes(s) ||
          (x.history || "").toLowerCase().includes(s))
      );
    });
  }, [active, catFilter, q]);

  const totalSpots = useMemo(() => ALL_DISTRICTS.reduce((a, d) => a + (d.spots?.length || 0), 0), []);
  const totalHotels = useMemo(() => ALL_DISTRICTS.reduce((a, d) => a + (d.hotels?.length || 0), 0), []);

  const downloadJson = () => {
    const b = new Blob([JSON.stringify(ALL_DISTRICTS, null, 2)], { type: "application/json" });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u;
    a.download = "bd_64_districts.json";
    a.click();
    URL.revokeObjectURL(u);
  };

  const activeTheme = active ? DIVISION_THEMES[active.division_bn] || DEFAULT_THEME : DEFAULT_THEME;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5">
          <button
            onClick={() => {
              setSelectedDistrictId(null);
              setCatFilter("ALL");
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-sm font-bold text-white shadow-sm">
              BD
            </span>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                {lang === "bn" ? "TourBD64 • বাংলাদেশ ভ্রমণ গাইড" : "TourBD64 • Bangladesh Travel Guide"}
              </h1>
              <p className="text-[11px] text-slate-500">
                {lang === "bn"
                  ? `৮ বিভাগ • ৬৪ জেলা • ${totalSpots} দর্শনীয় স্থান • ${totalHotels} হোটেল`
                  : `8 Divisions • 64 Districts • ${totalSpots} Spots • ${totalHotels} Hotels`}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Admin
            </Link>
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100"
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <button
              onClick={downloadJson}
              className="hidden rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 sm:inline-flex"
            >
              JSON
            </button>
          </div>
        </div>
      </header>

      {!active && (
        <section className="border-b border-slate-200 bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-teal-100 backdrop-blur">
                {lang === "bn" ? "হালকা, দ্রুত ও পূর্ণাঙ্গ ভ্রমণ তথ্যকোষ" : "Lightweight & Complete Travel Directory"}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                {lang === "bn"
                  ? "ঘুরে দেখুন বাংলাদেশের ৬৪ জেলা"
                  : "Explore All 64 Districts of Bangladesh"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-teal-100/90 sm:text-base">
                {lang === "bn"
                  ? "যাতায়াত, ভাড়া, দর্শনীয় স্থান, ইতিহাস, বিখ্যাত খাবার ও হোটেলের তথ্য এক জায়গায়—অপ্রয়োজনীয় ভারী ছবি ছাড়াই দ্রুত ব্রাউজ করুন।"
                  : "Transit, fares, tourist spots, history, local food, and hotels in one fast, clean interface."}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 max-w-xl">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "জেলা, দর্শনীয় স্থান, হোটেল বা বিখ্যাত খাবার লিখুন..."
                      : "Search district, spot, hotel, or local food..."
                  }
                  className="w-full rounded-2xl border-0 bg-white px-4 py-3 text-sm text-slate-900 shadow-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                {q && (
                  <button
                    onClick={() => setQ("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-200"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="text-xs text-teal-100">
                {lang === "bn"
                  ? `দেখানো হচ্ছে: ${filteredDistricts.length}টি জেলা`
                  : `Showing: ${filteredDistricts.length} districts`}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => setDivFilter("ALL")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  divFilter === "ALL"
                    ? "bg-white text-teal-900 shadow"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {lang === "bn" ? `সকল বিভাগ (${ALL_DISTRICTS.length})` : `All Divisions (${ALL_DISTRICTS.length})`}
              </button>
              {divisions.map((v) => (
                <button
                  key={v.bn}
                  onClick={() => setDivFilter(v.bn)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    divFilter === v.bn
                      ? "bg-white text-teal-900 shadow"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {lang === "bn" ? v.bn.replace(" বিভাগ", "") : v.en.replace(" Division", "")} ({v.count})
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {!active && (
        <main className="mx-auto max-w-7xl px-4 py-8">
          {filteredDistricts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-700">
                {lang === "bn" ? "কোনো জেলা বা তথ্য খুঁজে পাওয়া যায়নি" : "No matching districts found"}
              </p>
              <button
                onClick={() => {
                  setQ("");
                  setDivFilter("ALL");
                }}
                className="mt-3 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white"
              >
                {lang === "bn" ? "ফিল্টার রিসেট করুন" : "Reset Filters"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredDistricts.map((d) => {
                const theme = DIVISION_THEMES[d.division_bn] || DEFAULT_THEME;
                return (
                  <button
                    key={d.district_id}
                    onClick={() => {
                      setSelectedDistrictId(d.district_id);
                      setCatFilter("ALL");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
                  >
                    <div>
                      <div className={`bg-gradient-to-r ${theme.gradient} px-4 py-3 text-white`}>
                        <div className="flex items-center justify-between text-[11px] font-medium text-white/90">
                          <span>#{String(d.district_id).padStart(2, "0")}</span>
                          <span>{lang === "bn" ? d.division_bn : d.division_en}</span>
                        </div>
                        <h3 className="mt-1 text-lg font-bold tracking-tight">
                          {lang === "bn" ? d.district_bn : d.district_en}
                        </h3>
                        <p className="text-xs text-white/80">
                          {lang === "bn" ? d.district_en : d.district_bn}
                        </p>
                      </div>

                      <div className="p-4">
                        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {lang === "bn"
                            ? d.famous_local_food
                            : d.famous_local_food_en || d.famous_local_food}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-xs">
                      <span className="font-medium text-slate-600">
                        {lang === "bn" ? `ঢাকা: ${d.distance_from_dhaka_km} কি.মি.` : `Dhaka: ${d.distance_from_dhaka_km} km`}
                      </span>
                      <span className={`font-semibold ${theme.accent} group-hover:underline`}>
                        {lang === "bn"
                          ? `${d.spots?.length || 0} স্পট • ${d.hotels?.length || 0} হোটেল →`
                          : `${d.spots?.length || 0} Spots • ${d.hotels?.length || 0} Hotels →`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </main>
      )}

      {active && (
        <main className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setSelectedDistrictId(null);
                setCatFilter("ALL");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              ← {lang === "bn" ? "সকল জেলায় ফিরে যান" : "Back to All Districts"}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowImages(!showImages)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  showImages
                    ? "border-teal-700 bg-teal-700 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {showImages
                  ? lang === "bn"
                    ? "ছবি লুকান (ফাস্ট মোড)"
                    : "Hide Images (Fast)"
                  : lang === "bn"
                  ? "ছবি দেখান (ঐচ্ছিক)"
                  : "Show Images (Optional)"}
              </button>
            </div>
          </div>

          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className={`bg-gradient-to-r ${activeTheme.gradient} p-6 text-white`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                    {lang === "bn" ? active.division_bn : active.division_en} • #{active.district_id}
                  </span>
                  <h2 className="mt-2.5 text-2xl font-extrabold sm:text-3xl">
                    {lang === "bn" ? active.district_bn : active.district_en}{" "}
                    <span className="text-base font-normal text-white/80">
                      ({lang === "bn" ? active.district_en : active.district_bn})
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-right">
                  <div className="rounded-xl bg-white/15 px-3.5 py-2 backdrop-blur">
                    <div className="text-[11px] text-white/80">{lang === "bn" ? "ঢাকা থেকে" : "From Dhaka"}</div>
                    <div className="text-base font-bold">{active.distance_from_dhaka_km} KM</div>
                  </div>
                  <div className="rounded-xl bg-white/15 px-3.5 py-2 backdrop-blur">
                    <div className="text-[11px] text-white/80">{lang === "bn" ? "বিভাগীয় শহর" : "From HQ"}</div>
                    <div className="text-base font-bold">{active.distance_from_division_hq_km} KM</div>
                  </div>
                </div>
              </div>
            </div>

            {showImages && (
              <div className="h-56 w-full overflow-hidden bg-slate-100">
                <img
                  src={`/images/district_${active.district_id}.jpg`}
                  alt={lang === "bn" ? active.district_bn : active.district_en}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="p-5">
              <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="font-bold text-slate-900">
                    {lang === "bn" ? "যাতায়াত ও স্থানীয় ভাড়া" : "Transit & Local Fare"}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-600">
                    {lang === "bn" ? active.transit_info : active.transit_info_en || active.transit_info}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-teal-800">
                    {lang === "bn"
                      ? active.local_transport_and_fare
                      : active.local_transport_and_fare_en || active.local_transport_and_fare}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="font-bold text-slate-900">
                    {lang === "bn" ? "বিখ্যাত খাবার ও জরুরি যোগাযোগ" : "Famous Food & Emergency"}
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-700">
                    {lang === "bn"
                      ? active.famous_local_food
                      : active.famous_local_food_en || active.famous_local_food}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-rose-700">
                    {lang === "bn"
                      ? active.emergency_contacts
                      : active.emergency_contacts_en || active.emergency_contacts}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs text-amber-950">
                <strong>{lang === "bn" ? "ভ্রমণ টিপস: " : "Travel Tip: "}</strong>
                {lang === "bn" ? active.travel_tips : active.travel_tips_en || active.travel_tips}
              </div>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-slate-900">
              {lang === "bn" ? `দর্শনীয় স্থানসমূহ (${spots.length})` : `Tourist Spots (${spots.length})`}
            </h3>

            {districtCategories.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setCatFilter("ALL")}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    catFilter === "ALL" ? "bg-teal-700 text-white" : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {lang === "bn" ? "সবগুলো" : "All"}
                </button>
                {districtCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCatFilter(c)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      catFilter === c ? "bg-teal-700 text-white" : "bg-white border border-slate-200 text-slate-700"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {spots.map((s: any) => (
              <article
                key={s.spot_id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-200 hover:shadow-md"
              >
                <div>
                  {showImages && s.image_filename && (
                    <div className="mb-3.5 h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={`/images/${s.image_filename}`}
                        alt={lang === "bn" ? s.name_bn : s.name_en}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-teal-50 px-2 py-0.5 font-bold text-teal-800">{s.spot_id}</span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                      {lang === "bn" ? s.category : s.category_en || s.category}
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-lg font-bold text-slate-900">
                    {lang === "bn" ? s.name_bn : s.name_en}
                  </h4>
                  {lang === "bn" && <p className="text-xs text-slate-500">{s.name_en}</p>}

                  <p className="mt-2 text-xs font-medium text-teal-800">
                    {lang === "bn"
                      ? s.distance_from_district_hq
                      : s.distance_from_district_hq_en || s.distance_from_district_hq}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {lang === "bn" ? s.history : s.history_en || s.history}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <div>
                      <strong>{lang === "bn" ? "প্রবেশ ফি: " : "Entry Fee: "}</strong>
                      {lang === "bn" ? s.entry_fee : s.entry_fee_en || s.entry_fee}
                    </div>
                    <div>
                      <strong>{lang === "bn" ? "সময়সূচি: " : "Hours: "}</strong>
                      {lang === "bn" ? s.visiting_hours : s.visiting_hours_en || s.visiting_hours}
                    </div>
                    <div>
                      <strong>{lang === "bn" ? "সেরা সময়: " : "Best Time: "}</strong>
                      {lang === "bn" ? s.best_time_to_visit : s.best_time_to_visit_en || s.best_time_to_visit}
                    </div>
                    <div>
                      <strong>{lang === "bn" ? "ভ্রমণ ব্যপ্তি: " : "Duration: "}</strong>
                      {lang === "bn" ? s.estimated_duration : s.estimated_duration_en || s.estimated_duration}
                    </div>
                  </div>
                </div>

                <a
                  href={s.map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-800"
                >
                  {lang === "bn" ? "Google Maps-এ দেখুন" : "Open in Google Maps"}
                </a>
              </article>
            ))}
          </div>

          <h3 className="mb-4 text-lg font-bold text-slate-900">
            {lang === "bn"
              ? `আবাসিক হোটেল ও রিসোর্ট (${active.hotels?.length || 0})`
              : `Hotels & Resorts (${active.hotels?.length || 0})`}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(active.hotels || []).map((h: any) => (
              <div
                key={h.hotel_id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  {showImages && h.image_filename && (
                    <div className="mb-3 h-36 w-full overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={`/images/${h.image_filename}`}
                        alt={h.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800">{h.hotel_id}</span>
                    <span className="font-semibold text-teal-800">{h.price_range}</span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-slate-900">{h.name}</h4>
                  <p className="mt-1 text-xs text-slate-600">{h.location}</p>
                  {h.phone && (
                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      <a href={`tel:${h.phone.replace(/\s+/g, "")}`} className="underline hover:text-teal-700">
                        {h.phone}
                      </a>
                    </p>
                  )}
                </div>
                <a
                  href={h.map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex w-full items-center justify-center rounded-xl border border-teal-700 px-3 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-50"
                >
                  {lang === "bn" ? "ম্যাপ লোকেশন" : "Map Location"}
                </a>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}