"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import districtsRaw from "@/data/districts.json";

const ALL_DISTRICTS: any[] = districtsRaw as any[];

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [divFilter, setDivFilter] = useState("ALL");
  const [distId, setDistId] = useState(34);
  const [catFilter, setCatFilter] = useState("ALL");
  const [q, setQ] = useState("");

  const divisions = useMemo(() => {
    const m = new Map<string, { bn: string; en: string }>();
    ALL_DISTRICTS.forEach((d) => { if (!m.has(d.division_bn)) m.set(d.division_bn, { bn: d.division_bn, en: d.division_en }); });
    return Array.from(m.values());
  }, []);

  const dists = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ALL_DISTRICTS.filter((d) => {
      const okDiv = divFilter === "ALL" || d.division_bn === divFilter;
      if (!s) return okDiv;
      const hit = d.district_bn.toLowerCase().includes(s) || d.district_en.toLowerCase().includes(s) ||
        (d.spots || []).some((x: any) => x.name_bn.toLowerCase().includes(s) || x.name_en.toLowerCase().includes(s) || x.category.toLowerCase().includes(s)) ||
        (d.hotels || []).some((h: any) => h.name.toLowerCase().includes(s));
      return okDiv && hit;
    });
  }, [divFilter, q]);

  const active = useMemo(() => dists.find((d) => d.district_id === distId) || dists[0] || ALL_DISTRICTS[0], [dists, distId]);
  const cats = useMemo(() => {
    const set = new Set<string>();
    ALL_DISTRICTS.forEach((d) => (d.spots || []).forEach((s: any) => s.category && set.add(s.category)));
    return Array.from(set).slice(0, 10);
  }, []);

  const spots = useMemo(() => {
    if (!active) return [];
    const s = q.trim().toLowerCase();
    return (active.spots || []).filter((x: any) => {
      const okCat = catFilter === "ALL" || x.category.includes(catFilter);
      if (!s) return okCat;
      return okCat && (x.name_bn.toLowerCase().includes(s) || x.name_en.toLowerCase().includes(s) || x.history.toLowerCase().includes(s));
    });
  }, [active, catFilter, q]);

  const totalSpots = useMemo(() => ALL_DISTRICTS.reduce((a, d) => a + (d.spots?.length || 0), 0), []);
  const totalHotels = useMemo(() => ALL_DISTRICTS.reduce((a, d) => a + (d.hotels?.length || 0), 0), []);

  const downloadJson = () => {
    const b = new Blob([JSON.stringify(ALL_DISTRICTS, null, 2)], { type: "application/json" });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u; a.download = "bd_64_districts.json"; a.click(); URL.revokeObjectURL(u);
  };

  const firstSpotImg = active?.spots?.[0]?.image_filename ? `/images/${active.spots[0].image_filename}` : "";
  const coverPrimary = active ? `/images/district_${active.district_id}.jpg` : "";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <div>
            <h1 className="text-lg font-bold text-teal-900">{lang === "bn" ? "বাংলাদেশ ৬৪ জেলা ট্যুর গাইড" : "BD 64 Districts Tour Guide"}</h1>
            <p className="text-xs text-slate-500">{lang === "bn" ? `৮ বিভাগ • ৬৪ জেলা • ${totalSpots} স্পট • ${totalHotels} হোটেল` : `8 Div • 64 Dist • ${totalSpots} Spots • ${totalHotels} Hotels`}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/admin" className="rounded-lg border border-teal-700 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-900">Admin</Link>
            <button onClick={() => setLang(lang === "bn" ? "en" : "bn")} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">{lang === "bn" ? "English" : "বাংলা"}</button>
            <button onClick={downloadJson} className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white">JSON</button>
          </div>
        </div>
      </header>
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={lang === "bn" ? "জেলা, স্পট, হোটেল বা খাবার খুঁজুন..." : "Search district, spot, hotel, food..."} className="rounded-xl border px-4 py-2 text-sm" />
            <select value={divFilter} onChange={(e) => { setDivFilter(e.target.value); setCatFilter("ALL"); }} className="rounded-xl border bg-white px-4 py-2 text-sm">
              <option value="ALL">{lang === "bn" ? "সকল বিভাগ (৮)" : "All Divisions (8)"}</option>
              {divisions.map((v) => <option key={v.bn} value={v.bn}>{lang === "bn" ? v.bn : v.en}</option>)}
            </select>
            <select value={active?.district_id || ""} onChange={(e) => setDistId(Number(e.target.value))} className="rounded-xl border bg-white px-4 py-2 text-sm">
              {dists.map((d) => <option key={d.district_id} value={d.district_id}>{d.district_id}. {lang === "bn" ? d.district_bn : d.district_en} ({d.spots?.length || 0})</option>)}
            </select>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => setCatFilter("ALL")} className={`rounded-full px-3 py-1 text-xs font-medium ${catFilter === "ALL" ? "bg-teal-700 text-white" : "bg-slate-100"}`}>{lang === "bn" ? "সব" : "All"}</button>
            {cats.map((c) => <button key={c} onClick={() => setCatFilter(c)} className={`rounded-full px-3 py-1 text-xs font-medium ${catFilter === c ? "bg-teal-700 text-white" : "bg-slate-100"}`}>{c}</button>)}
          </div>
        </div>
      </section>
      {active && (
        <main className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-6 rounded-2xl border bg-white p-5 shadow-sm">
            <div className="mb-4 h-56 w-full overflow-hidden rounded-xl bg-slate-100">
              <img
                key={`${active.district_id}-cover`}
                src={coverPrimary}
                alt={lang === "bn" ? active.district_bn : active.district_en}
                className="h-full w-full object-cover"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  if (firstSpotImg && !img.dataset.spotFallback) {
                    img.dataset.spotFallback = "1";
                    img.src = firstSpotImg;
                  } else {
                    img.style.display = "none";
                  }
                }}
              />
            </div>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-4">
              <div>
                <span className="rounded bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">{lang === "bn" ? active.division_bn : active.division_en}</span>
                <h2 className="mt-2 text-2xl font-bold">{lang === "bn" ? active.district_bn : active.district_en} <span className="text-sm font-normal text-slate-500">({lang === "bn" ? active.district_en : active.district_bn})</span></h2>
              </div>
              <div className="grid grid-cols-2 gap-2 text-right">
                <div className="rounded-xl bg-slate-50 px-3 py-2"><div className="text-[11px] text-slate-500">{lang === "bn" ? "ঢাকা থেকে" : "From Dhaka"}</div><div className="text-sm font-bold text-teal-800">{active.distance_from_dhaka_km} KM</div><div className="text-[11px] text-slate-600">{lang === "bn" ? active.distance_from_dhaka_desc : (active.distance_from_dhaka_desc_en || active.distance_from_dhaka_desc)}</div></div>
                <div className="rounded-xl bg-slate-50 px-3 py-2"><div className="text-[11px] text-slate-500">{lang === "bn" ? "বিভাগ থেকে" : "From HQ"}</div><div className="text-sm font-bold text-teal-800">{active.distance_from_division_hq_km} KM</div><div className="text-[11px] text-slate-600">{lang === "bn" ? active.distance_from_division_hq_desc : (active.distance_from_division_hq_desc_en || active.distance_from_division_hq_desc)}</div></div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 text-sm">
              <div className="rounded-xl bg-slate-50 p-3.5"><div className="font-semibold">{lang === "bn" ? "যাতায়াত ও ভাড়া" : "Transit & Fare"}</div><p className="mt-1 text-slate-600">{lang === "bn" ? active.transit_info : (active.transit_info_en || active.transit_info)}</p><p className="mt-1 text-xs font-medium text-teal-800">{lang === "bn" ? active.local_transport_and_fare : (active.local_transport_and_fare_en || active.local_transport_and_fare)}</p></div>
              <div className="rounded-xl bg-slate-50 p-3.5"><div className="font-semibold">{lang === "bn" ? "বিখ্যাত খাবার ও জরুরি" : "Food & Emergency"}</div><p className="mt-1">{lang === "bn" ? active.famous_local_food : (active.famous_local_food_en || active.famous_local_food)}</p><p className="mt-1 text-xs text-rose-700">{lang === "bn" ? active.emergency_contacts : (active.emergency_contacts_en || active.emergency_contacts)}</p></div>
            </div>
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900"><strong>{lang === "bn" ? "টিপস: " : "Tip: "}</strong>{lang === "bn" ? active.travel_tips : (active.travel_tips_en || active.travel_tips)}</div>
          </div>
          <h3 className="mb-4 text-lg font-bold">{lang === "bn" ? `দর্শনীয় স্থান (${spots.length})` : `Spots (${spots.length})`}</h3>
          <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {spots.map((s: any) => (
              <article key={s.spot_id} className="flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm">
                <div>
                  <div className="mb-3 h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                    <img src={`/images/${s.image_filename}`} alt={lang === "bn" ? s.name_bn : s.name_en} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-teal-50 px-2 py-0.5 font-bold text-teal-800">{s.spot_id}</span>
                    <span className="rounded bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">{lang === "bn" ? s.category : (s.category_en || s.category)}</span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold">{lang === "bn" ? s.name_bn : s.name_en}</h4>
                  {lang === "bn" && <p className="text-xs text-slate-500">{s.name_en}</p>}
                  <p className="mt-2 text-xs font-medium text-teal-800">{lang === "bn" ? s.distance_from_district_hq : (s.distance_from_district_hq_en || s.distance_from_district_hq)}</p>
                  <p className="mt-2.5 text-sm text-slate-700">{lang === "bn" ? s.history : (s.history_en || s.history)}</p>
                  <div className="mt-3 space-y-1 border-t pt-2.5 text-xs text-slate-600">
                    <div><strong>{lang === "bn" ? "ফি: " : "Fee: "}</strong>{lang === "bn" ? s.entry_fee : (s.entry_fee_en || s.entry_fee)}</div>
                    <div><strong>{lang === "bn" ? "সময়: " : "Hours: "}</strong>{s.visiting_hours}</div>
                    <div><strong>{lang === "bn" ? "সেরা সময়: " : "Best: "}</strong>{s.best_time_to_visit}</div>
                    <div><strong>{lang === "bn" ? "ব্যপ্তি: " : "Duration: "}</strong>{lang === "bn" ? s.estimated_duration : (s.estimated_duration_en || s.estimated_duration)}</div>
                  </div>
                </div>
                <a href={s.map_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800">{lang === "bn" ? "Google Maps-এ দেখুন" : "Open in Google Maps"}</a>
              </article>
            ))}
          </div>
          <h3 className="mb-4 text-lg font-bold">{lang === "bn" ? `হোটেল ও রিসোর্ট (${active.hotels?.length || 0})` : `Hotels (${active.hotels?.length || 0})`}</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {(active.hotels || []).map((h: any) => (
              <div key={h.hotel_id} className="flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-sm">
                <div>
                  <div className="mb-3 h-40 w-full overflow-hidden rounded-xl bg-slate-100">
                    <img src={`/images/${h.image_filename}`} alt={h.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800">{h.hotel_id}</span>
                    <span className="font-semibold text-teal-800">{h.price_range}</span>
                  </div>
                  <h4 className="mt-1.5 text-base font-bold">{h.name}</h4>
                  <p className="mt-1 text-xs text-slate-600">{h.location}</p>
                  <p className="mt-2 text-xs font-semibold"><a href={`tel:${h.phone.replace(/\s+/g, "")}`} className="underline">{h.phone}</a></p>
                </div>
                <a href={h.map_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-teal-700 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50">{lang === "bn" ? "ম্যাপ লোকেশন" : "Map Location"}</a>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}