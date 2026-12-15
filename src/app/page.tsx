"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import districtsRaw from "@/data/districts.json";

const ALL_DISTRICTS: any[] = districtsRaw as any[];

const HERO_SLIDES = [
  {
    id: "COX-01",
    districtId: 13,
    tag_bn: "সমুদ্র সৈকত",
    tag_en: "Beaches",
    title_bn: "কক্সবাজার সমুদ্র সৈকত",
    title_en: "Cox's Bazar Sea Beach",
    desc_bn: "বঙ্গোপসাগরের কোলঘেঁষে ১২০ কিলোমিটার দীর্ঘ পৃথিবীর বৃহত্তম অবিচ্ছিন্ন প্রাকৃতিক বালুকাময় সমুদ্র সৈকত।",
    desc_en: "Home to the world's longest unbroken natural sea beach stretching 120 km along the Bay of Bengal.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    localFallback: "/images/COX-01_Cox_s_Bazar_Sea_Beach_Himchari.jpg",
    fallbackGradient: "from-sky-950 via-cyan-900 to-teal-900",
  },
  {
    id: "KHU-01",
    districtId: 35,
    tag_bn: "বন ও বন্যপ্রাণী",
    tag_en: "Forests & Wildlife",
    title_bn: "সুন্দরবন ম্যানগ্রোভ বন",
    title_en: "The Sundarbans Mangrove Forest",
    desc_bn: "রয়্যাল বেঙ্গল টাইগার ও চিত্রা হরিণের আবাসস্থল—বিশ্বের বৃহত্তম একক ম্যানগ্রোভ বন ও ইউনেস্কো বিশ্ব ঐতিহ্য।",
    desc_en: "The world's largest mangrove forest, UNESCO World Heritage site, and home to the Royal Bengal Tiger.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80",
    localFallback: "/images/KHU-01_Sundarbans.jpg",
    fallbackGradient: "from-emerald-950 via-teal-900 to-green-950",
  },
  {
    id: "BAN-01",
    districtId: 12,
    tag_bn: "পাহাড় ও পর্বত",
    tag_en: "Hills & Mountains",
    title_bn: "নীলগিরি ও বান্দরবান পাহাড়",
    title_en: "Nilgiri & Bandarban Hills",
    desc_bn: "মেঘের ভেলা, সবুজ পাহাড়ি চূড়া, ঝর্ণা এবং বৈচিত্র্যময় ক্ষুদ্র নৃগোষ্ঠীর সংস্কৃতির অনন্য মিলনস্থল।",
    desc_en: "Mist-covered mountain peaks, scenic waterfalls, and vibrant indigenous hill cultures.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
    localFallback: "/images/BAN-01_Nilgiri_Nilachal_Chimbuk.jpg",
    fallbackGradient: "from-slate-900 via-emerald-950 to-teal-900",
  },
  {
    id: "DHK-01",
    districtId: 1,
    tag_bn: "ঐতিহাসিক স্থান",
    tag_en: "Historical Sites",
    title_bn: "লালবাগ কেল্লা, পুরান ঢাকা",
    title_en: "Lalbagh Fort, Old Dhaka",
    desc_bn: "সপ্তদশ শতাব্দীতে নির্মিত মুঘল স্থাপত্যের অনন্য নিদর্শন ও পরীবিবির মাজার কমপ্লেক্স।",
    desc_en: "A stunning 17th-century Mughal fort complex showcasing timeless architecture in Old Dhaka.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80",
    localFallback: "/images/DHK-01_Lalbagh_Fort.jpg",
    fallbackGradient: "from-amber-950 via-stone-900 to-teal-950",
  },
  {
    id: "BOG-01",
    districtId: 23,
    tag_bn: "প্রত্নতাত্ত্বিক স্থান",
    tag_en: "Archaeological Sites",
    title_bn: "মহাস্থানগড়, বগুড়া",
    title_en: "Mahasthangarh, Bogura",
    desc_bn: "খ্রিস্টপূর্ব তৃতীয় শতাব্দীর প্রাচীন পুণ্ড্রনগরের ধ্বংসাবশেষ—বাংলাদেশের প্রাচীনতম প্রত্নতাত্ত্বিক নগরী।",
    desc_en: "The oldest known archaeological city in Bangladesh, dating back to the 3rd century BC.",
    image:
      "https://images.unsplash.com/photo-1590076630512-4814634540bd?auto=format&fit=crop&w=1600&q=80",
    localFallback: "/images/BOG-01_Mahasthangarh.jpg",
    fallbackGradient: "from-orange-950 via-amber-900 to-stone-900",
  },
];

// প্রতিটি ক্যাটাগরির নিজস্ব থিম ও বাস্তব ব্যাকগ্রাউন্ড ছবি
const ADVENTURE_CATEGORIES = [
  {
    id: "beaches",
    icon: "🏖️",
    title_en: "Beaches",
    title_bn: "সমুদ্র সৈকত",
    subtitle_en: "Golden sands & coastal waves",
    subtitle_bn: "সোনালি বালুকাবেলা ও উপকূল",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_beaches.jpg",
    gradient: "from-sky-900 via-cyan-800 to-blue-950",
    keywords: ["সৈকত", "beach", "কুয়াকাটা", "পতেঙ্গা", "কক্সবাজার"],
  },
  {
    id: "hills",
    icon: "⛰️",
    title_en: "Hills & Mountains",
    title_bn: "পাহাড় ও পর্বত",
    subtitle_en: "Misty peaks & highland trails",
    subtitle_bn: "মেঘের পাহাড়, চূড়া ও ভিউপয়েন্ট",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_hills_mountains.jpg",
    gradient: "from-teal-900 via-emerald-800 to-slate-900",
    keywords: ["পাহাড়", "পর্বত", "hill", "mountain", "নীলগিরি", "নীলাচল", "সাজেক", "চিম্বুক"],
  },
  {
    id: "forests",
    icon: "🌿",
    title_en: "Forests & Wildlife",
    title_bn: "বন ও বন্যপ্রাণী",
    subtitle_en: "Mangroves, parks & wildlife",
    subtitle_bn: "ম্যানগ্রোভ বন, সাফারি ও ইকোপার্ক",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_forests_wildlife.jpg",
    gradient: "from-emerald-900 via-green-800 to-teal-950",
    keywords: ["বন", "সুন্দরবন", "পার্ক", "অরণ্য", "forest", "wildlife", "উদ্যান", "বন্যপ্রাণী", "রাতারগুল"],
  },
  {
    id: "historical",
    icon: "🏛️",
    title_en: "Historical Sites",
    title_bn: "ঐতিহাসিক স্থান",
    subtitle_en: "Forts, mosques & heritage landmarks",
    subtitle_bn: "কেল্লা, ঐতিহাসিক মসজিদ ও স্মৃতি",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_historical_sites.jpg",
    gradient: "from-amber-900 via-orange-900 to-stone-950",
    keywords: ["ঐতিহাসিক", "দুর্গ", "কেল্লা", "স্মৃতিসৌধ", "মসজিদ", "মন্দির", "মাজার", "historic"],
  },
  {
    id: "archaeological",
    icon: "🏺",
    title_en: "Archaeological Sites",
    title_bn: "প্রত্নতাত্ত্বিক স্থান",
    subtitle_en: "Ancient ruins & civilization relics",
    subtitle_bn: "প্রাচীন ধ্বংসাবশেষ ও প্রত্নস্থল",
    image: "/images/3e35b95f-2d9c-447c-a7b0-ca10ad2b4307.jpg",
    localFallback: "/images/da75fcbb-55f9-4e12-a216-948da4289c03.jpg",
    gradient: "from-stone-900 via-amber-900 to-orange-950",
    keywords: ["প্রত্ন", "বিহার", "মহাস্থান", "পাহাড়পুর", "archaeological", "ruins", "প্রাচীন"],
  },
  {
    id: "rivers",
    icon: "🌊",
    title_en: "Rivers & Lakes",
    title_bn: "নদী ও হ্রদ",
    subtitle_en: "Scenic rivers, haors & tranquil lakes",
    subtitle_bn: "নদী, হাওর, বিল ও প্রাকৃতিক হ্রদ",
    image: "/images/da75fcbb-55f9-4e12-a216-948da4289c03.jpg",
    localFallback: "/images/d158bae6-d93e-40b5-a812-a7a844b3e610.jpg",
    gradient: "from-cyan-900 via-blue-900 to-slate-950",
    keywords: ["নদী", "হ্রদ", "লেক", "হাওর", "বিল", "river", "lake", "haor"],
  },
  {
    id: "waterfalls",
    icon: "💧",
    title_en: "Waterfalls & Springs",
    title_bn: "ঝর্ণা ও জলপ্রপাত",
    subtitle_en: "Cascading streams & crystal springs",
    subtitle_bn: "পাহাড়ি ঝর্ণা ও স্বচ্ছ জলপ্রপাত",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_waterfalls_springs.jpg",
    gradient: "from-blue-900 via-cyan-800 to-teal-950",
    keywords: ["ঝর্ণা", "জলপ্রপাত", "waterfall", "spring", "মাধবকুণ্ড", "হামহাম", "নাফাখুম"],
  },
  {
    id: "tea_gardens",
    icon: "🍃",
    title_en: "Tea Gardens & Valleys",
    title_bn: "চা বাগান ও উপত্যকা",
    subtitle_en: "Rolling green estates & lush valleys",
    subtitle_bn: "সবুজ চা বাগান ও পাহাড়ি উপত্যকা",
    image: "/images/d158bae6-d93e-40b5-a812-a7a844b3e610.jpg",
    localFallback: "/images/3e35b95f-2d9c-447c-a7b0-ca10ad2b4307.jpg",
    gradient: "from-green-900 via-emerald-800 to-lime-950",
    keywords: ["চা", "বাগান", "উপত্যকা", "tea", "valley", "শ্রীমঙ্গল", "লাউয়াছড়া"],
  },
  {
    id: "islands",
    icon: "🏝️",
    title_en: "Islands & Coast",
    title_bn: "দ্বীপ ও উপকূল",
    subtitle_en: "Coral islands & tidal estuaries",
    subtitle_bn: "প্রবাল দ্বীপ, চর ও সামুদ্রিক উপকূল",
    image:
      "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_islands_coast.jpg",
    gradient: "from-cyan-950 via-sky-900 to-emerald-950",
    keywords: ["দ্বীপ", "চর", "island", "সেন্ট মার্টিন", "নিঝুম", "মহেশখালী"],
  },
  {
    id: "palaces_museums",
    icon: "🏰",
    title_en: "Palaces & Museums",
    title_bn: "রাজবাড়ী ও জাদুঘর",
    subtitle_en: "Zamindar houses, palaces & galleries",
    subtitle_bn: "জমিদার বাড়ি, প্রাসাদ ও জাদুঘর",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80",
    localFallback: "/images/category_palaces_museums.jpg",
    gradient: "from-purple-950 via-indigo-900 to-slate-950",
    keywords: ["জমিদার", "রাজবাড়ী", "প্রাসাদ", "জাদুঘর", "museum", "palace", "তাজহাট", "আহসান"],
  },
];

const SEASONAL_PICKS = [
  {
    badge_bn: "শীত ও বসন্ত (অক্টোবর–মার্চ)",
    badge_en: "Winter & Spring (Oct–Mar)",
    title_bn: "প্রত্নস্থল, ঐতিহ্য ও ভ্রমণ",
    title_en: "Heritage & Landmark Trails",
    desc_bn: "শান্ত আবহাওয়া ও পরিষ্কার আকাশে ঐতিহাসিক ও প্রত্নতাত্ত্বিক স্থান ঘুরে দেখার আদর্শ সময়।",
    desc_en: "Crisp weather and clear skies make this season ideal for heritage and historic landmarks.",
    query: "ঐতিহ্য",
    image: "/images/3e35b95f-2d9c-447c-a7b0-ca10ad2b4307.jpg",
    localFallback: "/images/da75fcbb-55f9-4e12-a216-948da4289c03.jpg",
    gradient: "from-stone-950 via-amber-900 to-slate-950",
    btn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
  },
  {
    badge_bn: "বর্ষা ও শরৎ (জুন–সেপ্টেম্বর)",
    badge_en: "Monsoon & Autumn (Jun–Sep)",
    title_bn: "নদী, হাওর ও হ্রদ",
    title_en: "Rivers & Lakes",
    desc_bn: "বর্ষায় নদী, হাওর ও প্রাকৃতিক হ্রদের রূপ থাকে সবচেয়ে সজীব ও প্রাণবন্ত।",
    desc_en: "Monsoon brings rivers, haors, and tranquil lakes to life.",
    query: "নদী",
    image: "/images/da75fcbb-55f9-4e12-a216-948da4289c03.jpg",
    localFallback: "/images/d158bae6-d93e-40b5-a812-a7a844b3e610.jpg",
    gradient: "from-cyan-950 via-blue-900 to-slate-950",
    btn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
  },
  {
    badge_bn: "সব ঋতুর সবুজ ভ্রমণ",
    badge_en: "All-Season Green Escapes",
    title_bn: "চা বাগান ও উপত্যকা",
    title_en: "Tea Gardens & Valleys",
    desc_bn: "সবুজ চা বাগান ও পাহাড়ি উপত্যকার মাঝে প্রশান্ত সময় কাটানোর চমৎকার গন্তব্য।",
    desc_en: "Rolling green estates and lush valleys for peaceful getaways.",
    query: "বাগান",
    image: "/images/d158bae6-d93e-40b5-a812-a7a844b3e610.jpg",
    localFallback: "/images/3e35b95f-2d9c-447c-a7b0-ca10ad2b4307.jpg",
    gradient: "from-emerald-950 via-green-900 to-slate-950",
    btn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
  },
];

const POPULAR_SEARCHES = ["কক্সবাজার", "সুন্দরবন", "বান্দরবান", "সিলেট", "কুয়াকাটা", "ঢাকা", "বগুড়া", "রংপুর"];

const DIVISION_INFO: Record<string, { gradient: string; accent: string; desc_bn: string; desc_en: string }> = {
  "ঢাকা বিভাগ": {
    gradient: "from-teal-600 to-emerald-700",
    accent: "text-teal-700",
    desc_bn: "বাংলাদেশের প্রাণকেন্দ্র—ঐতিহাসিক মুঘল স্থাপত্য, নদী বন্দর ও সমৃদ্ধ সংস্কৃতির অঞ্চল।",
    desc_en: "The heart of Bangladesh, rich in Mughal heritage, river ports, and vibrant culture.",
  },
  "চট্টগ্রাম বিভাগ": {
    gradient: "from-sky-600 to-blue-700",
    accent: "text-sky-700",
    desc_bn: "পাহাড়, সমুদ্র সৈকত, প্রবাল দ্বীপ এবং সবুজ উপত্যকার অপূর্ব লীলাভূমি।",
    desc_en: "A breathtaking blend of sea beaches, coral islands, and misty hill tracts.",
  },
  "খুলনা বিভাগ": {
    gradient: "from-emerald-600 to-green-700",
    accent: "text-emerald-700",
    desc_bn: "সুন্দরবন ম্যানগ্রোভ বন, ষাট গম্বুজ মসজিদ এবং সাহিত্য-সংস্কৃতির পীঠস্থান।",
    desc_en: "Home to the Sundarbans mangrove forest, Sixty Dome Mosque, and literary heritage.",
  },
  "রাজশাহী বিভাগ": {
    gradient: "from-amber-600 to-orange-700",
    accent: "text-amber-700",
    desc_bn: "প্রাচীন বৌদ্ধ বিহার, মহাস্থানগড়, আমবাগান ও ঐতিহ্যবাহী রেশম নগরী।",
    desc_en: "Famous for ancient archaeological ruins, terracotta temples, and mango orchards.",
  },
  "সিলেট বিভাগ": {
    gradient: "from-cyan-600 to-teal-700",
    accent: "text-cyan-700",
    desc_bn: "সবুজ চা বাগান, রাতারগুল সোয়াম্প ফরেস্ট, হাওর ও স্বচ্ছ জলের ঝর্ণার দেশ।",
    desc_en: "Land of emerald tea estates, freshwater swamp forests, haors, and clear rivers.",
  },
  "রংপুর বিভাগ": {
    gradient: "from-indigo-600 to-violet-700",
    accent: "text-indigo-700",
    desc_bn: "কান্তজিউ মন্দির, তাজহাট জমিদার বাড়ি এবং উত্তরের শান্ত প্রাকৃতিক সৌন্দর্য।",
    desc_en: "Known for terracotta temples, historic palaces, and serene northern landscapes.",
  },
  "বরিশাল বিভাগ": {
    gradient: "from-blue-600 to-cyan-700",
    accent: "text-blue-700",
    desc_bn: "নদীমাতৃক জনপদ, ভাসমান পেয়ারা বাজার এবং সূর্যোদয়-সূর্যাস্তের কুয়াকাটা সৈকত।",
    desc_en: "Riverine delta famous for floating guava markets and Kuakata panoramic beach.",
  },
  "ময়মনসিংহ বিভাগ": {
    gradient: "from-lime-600 to-emerald-700",
    accent: "text-lime-700",
    desc_bn: "গারো পাহাড়ের পাদদেশ, বিরিশিরি চীনামাটির পাহাড় এবং লোকসংস্কৃতির ভাণ্ডার।",
    desc_en: "Foothills of Garo Hills, Birishiri ceramic hills, and rich folk traditions.",
  },
};

const DEFAULT_DIV = {
  gradient: "from-teal-600 to-emerald-700",
  accent: "text-teal-700",
  desc_bn: "বাংলাদেশের অন্যতম বৈচিত্র্যময় ভ্রমণ অঞ্চল।",
  desc_en: "One of the most diverse travel regions of Bangladesh.",
};

const FAQS = [
  {
    q_bn: "বাংলাদেশ ভ্রমণের সেরা সময় কোনটি?",
    q_en: "When is the best time to travel in Bangladesh?",
    a_bn: "অক্টোবর থেকে মার্চ (শীত ও বসন্তকাল) সমুদ্র সৈকত, সুন্দরবন ও ঐতিহাসিক স্থান ভ্রমণের জন্য সবচেয়ে আরামদায়ক। তবে সিলেট, সাজেক ও হাওর অঞ্চলের সবুজ রূপ দেখতে বর্ষাকাল (জুন–সেপ্টেম্বর) দারুণ।",
    a_en: "October to March offers cool, dry weather ideal for beaches, the Sundarbans, and heritage sites, while June to September is best for lush tea gardens, haors, and cloud-covered hills.",
  },
  {
    q_bn: "৬৪ জেলার দর্শনীয় স্থান ও হোটেলের তথ্য কীভাবে খুঁজব?",
    q_en: "How can I find spots and hotels across all 64 districts?",
    a_bn: "সার্চ বারে জেলার নাম, দর্শনীয় স্থান বা খাবারের নাম লিখুন অথবা ৮টি বিভাগের যেকোনো একটি নির্বাচন করে কাঙ্ক্ষিত জেলার কার্ডে ক্লিক করুন।",
    a_en: "Type any district, spot, or local dish into the search bar, or filter by one of the 8 divisions and click a district card for full transit, spot, and hotel details.",
  },
  {
    q_bn: "স্থানীয় যাতায়াত ও প্রবেশ ফি-এর তথ্য কি আপডেট করা?",
    q_en: "Are local transit and entry fee details included?",
    a_bn: "হ্যাঁ, প্রতিটি জেলার সাথে ঢাকা ও বিভাগীয় শহর থেকে দূরত্ব, বাস/ট্রেন রুট, স্থানীয় ভাড়ার ধারণা, দর্শনীয় স্থানের সময়সূচি ও প্রবেশ ফি যুক্ত আছে।",
    a_en: "Yes, each district includes distance from Dhaka and division HQ, transit routes, local fare estimates, visiting hours, and entry fees.",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [heroIdx, setHeroIdx] = useState(0);
  const [divFilter, setDivFilter] = useState("ALL");
  const [adventureFilter, setAdventureFilter] = useState<string | null>(null);
  const [selectedDistrictId, setSelectedDistrictId] = useState<number | null>(null);
  const [catFilter, setCatFilter] = useState("ALL");
  const [q, setQ] = useState("");
  const [showImages, setShowImages] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const categoryRef = useRef<HTMLElement>(null);
  const directoryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (selectedDistrictId !== null) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [selectedDistrictId]);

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

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ADVENTURE_CATEGORIES.forEach((cat) => {
      let total = 0;
      ALL_DISTRICTS.forEach((d) => {
        (d.spots || []).forEach((sp: any) => {
          const hay = `${sp.name_bn || ""} ${sp.name_en || ""} ${sp.category || ""}`.toLowerCase();
          if (cat.keywords.some((kw) => hay.includes(kw.toLowerCase()))) {
            total += 1;
          }
        });
      });
      counts[cat.id] = total;
    });
    return counts;
  }, []);

  const activeAdventure = useMemo(
    () => ADVENTURE_CATEGORIES.find((c) => c.id === adventureFilter) || null,
    [adventureFilter]
  );

  const filteredDistricts = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ALL_DISTRICTS.filter((d) => {
      const okDiv = divFilter === "ALL" || d.division_bn === divFilter;
      if (!okDiv) return false;

      if (activeAdventure) {
        const hasCatSpot = (d.spots || []).some((sp: any) => {
          const hay = `${sp.name_bn || ""} ${sp.name_en || ""} ${sp.category || ""}`.toLowerCase();
          return activeAdventure.keywords.some((kw) => hay.includes(kw.toLowerCase()));
        });
        if (!hasCatSpot) return false;
      }

      if (!s) return true;
      return (
        d.district_bn.toLowerCase().includes(s) ||
        d.district_en.toLowerCase().includes(s) ||
        (d.famous_local_food || "").toLowerCase().includes(s) ||
        (d.spots || []).some(
          (x: any) =>
            x.name_bn.toLowerCase().includes(s) ||
            x.name_en.toLowerCase().includes(s) ||
            (x.category || "").toLowerCase().includes(s)
        ) ||
        (d.hotels || []).some((h: any) => h.name.toLowerCase().includes(s))
      );
    });
  }, [divFilter, activeAdventure, q]);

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

  const currentSlide = HERO_SLIDES[heroIdx];
  const activeDivMeta = active ? DIVISION_INFO[active.division_bn] || DEFAULT_DIV : DEFAULT_DIV;
  const selectedDivMeta = divFilter !== "ALL" ? DIVISION_INFO[divFilter] || DEFAULT_DIV : null;

  const scrollToDirectory = () => {
    directoryRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCategories = () => {
    categoryRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const openDistrict = (id: number) => {
    const exists = ALL_DISTRICTS.find((d) => d.district_id === id);
    if (exists) {
      setSelectedDistrictId(id);
      setCatFilter("ALL");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToDirectory();
    }
  };

  const downloadJson = () => {
    const b = new Blob([JSON.stringify(ALL_DISTRICTS, null, 2)], { type: "application/json" });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u;
    a.download = "bd_64_districts.json";
    a.click();
    URL.revokeObjectURL(u);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => {
              setSelectedDistrictId(null);
              setCatFilter("ALL");
              setAdventureFilter(null);
              setQ("");
              setDivFilter("ALL");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-sm font-extrabold text-white shadow-sm">
              BD
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">TourBD64</span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  64 Districts
                </span>
              </div>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                {lang === "bn" ? "বাংলাদেশ ভ্রমণ ও পর্যটন গাইড" : "Beautiful Bangladesh Travel Directory"}
              </p>
            </div>
          </button>

          {!active && (
            <nav className="hidden items-center gap-6 text-xs font-semibold text-slate-600 md:flex">
              <button onClick={scrollToCategories} className="hover:text-emerald-700">
                {lang === "bn" ? "ক্যাটাগরি (১০)" : "Categories (10)"}
              </button>
              <button onClick={scrollToDirectory} className="hover:text-emerald-700">
                {lang === "bn" ? "৬৪ জেলা" : "Destinations"}
              </button>
              <a href="#seasonal-picks" className="hover:text-emerald-700">
                {lang === "bn" ? "মৌসুমী ভ্রমণ" : "Seasonal"}
              </a>
              <a href="#travel-faq" className="hover:text-emerald-700">
                {lang === "bn" ? "ভ্রমণ গাইড ও প্রশ্ন" : "Guides & FAQ"}
              </a>
            </nav>
          )}

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Admin
            </Link>
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              {lang === "bn" ? "English" : "বাংলা"}
            </button>
            <button
              onClick={downloadJson}
              className="hidden rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800 sm:inline-flex"
            >
              JSON
            </button>
          </div>
        </div>
      </header>

      {!active && (
        <>
          <section className={`relative overflow-hidden bg-gradient-to-br ${currentSlide.fallbackGradient} text-white`}>
            <img
              key={currentSlide.image}
              src={currentSlide.image}
              alt={lang === "bn" ? currentSlide.title_bn : currentSlide.title_en}
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition-all duration-700"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                if (img.dataset.fallbackApplied) {
                  img.style.display = "none";
                  return;
                }
                img.dataset.fallbackApplied = "1";
                img.src = currentSlide.localFallback;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/25" />

            <div className="relative mx-auto max-w-7xl px-4 py-14 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-200 backdrop-blur-md">
                    <span>✨</span>
                    <span>
                      {lang === "bn"
                        ? "বাংলাদেশ পর্যটন • ৬৪ জেলার পূর্ণাঙ্গ নির্দেশিকা"
                        : "Discover Bangladesh • Complete 64 Districts Guide"}
                    </span>
                  </div>

                  <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                    {lang === "bn" ? (
                      <>
                        প্রকৃতির অপার সৌন্দর্য ও{" "}
                        <span className="text-emerald-300">ঐতিহ্যের বাংলাদেশ</span>
                      </>
                    ) : (
                      <>
                        Your Ultimate Guide for{" "}
                        <span className="text-emerald-300">Bangladesh Travel</span>
                      </>
                    )}
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    {lang === "bn"
                      ? "কক্সবাজারের দীর্ঘতম সমুদ্র সৈকত, সুন্দরবনের গহিন অরণ্য, সিলেটের সবুজ চা বাগান থেকে শুরু করে দেশের ৬৪ জেলার দর্শনীয় স্থান, যাতায়াত, ভাড়া ও হোটেলের তথ্য জানুন এক ক্লিকে।"
                      : "Explore pristine sea beaches, the Sundarbans mangrove forest, emerald tea gardens, ancient UNESCO heritage sites, and complete travel info across all 64 districts."}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      onClick={scrollToCategories}
                      className="rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-400"
                    >
                      {lang === "bn" ? "Explore by Category (১০) ↓" : "Explore by Category (10) ↓"}
                    </button>
                    <button
                      onClick={() => openDistrict(currentSlide.districtId)}
                      className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                    >
                      {lang === "bn"
                        ? `${currentSlide.title_bn} দেখুন →`
                        : `View ${currentSlide.title_en} →`}
                    </button>
                  </div>

                  <div className="mt-9 grid max-w-xl grid-cols-4 gap-3 border-t border-white/15 pt-6">
                    <div>
                      <div className="text-2xl font-extrabold text-white sm:text-3xl">৮</div>
                      <div className="text-[11px] text-slate-300">{lang === "bn" ? "বিভাগ" : "Divisions"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-emerald-300 sm:text-3xl">৬৪</div>
                      <div className="text-[11px] text-slate-300">{lang === "bn" ? "জেলা" : "Districts"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-white sm:text-3xl">{totalSpots}+</div>
                      <div className="text-[11px] text-slate-300">{lang === "bn" ? "স্পট" : "Spots"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold text-emerald-300 sm:text-3xl">{totalHotels}+</div>
                      <div className="text-[11px] text-slate-300">{lang === "bn" ? "হোটেল" : "Hotels"}</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl border border-white/20 bg-slate-900/75 p-5 shadow-2xl backdrop-blur-md">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 font-semibold text-emerald-300">
                        {lang === "bn" ? currentSlide.tag_bn : currentSlide.tag_en}
                      </span>
                      <span className="text-slate-400">
                        {heroIdx + 1} / {HERO_SLIDES.length}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-white">
                      {lang === "bn" ? currentSlide.title_bn : currentSlide.title_en}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {lang === "bn" ? currentSlide.desc_bn : currentSlide.desc_en}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <button
                        onClick={() => openDistrict(currentSlide.districtId)}
                        className="text-xs font-bold text-emerald-300 hover:text-emerald-200 hover:underline"
                      >
                        {lang === "bn" ? "বিস্তারিত ভ্রমণ গাইড →" : "Explore Destination →"}
                      </button>

                      <div className="flex items-center gap-1.5">
                        {HERO_SLIDES.map((s, idx) => (
                          <button
                            key={s.id}
                            onClick={() => setHeroIdx(idx)}
                            aria-label={s.title_en}
                            className={`h-2 rounded-full transition-all ${
                              heroIdx === idx ? "w-6 bg-emerald-400" : "w-2 bg-white/30 hover:bg-white/60"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="border-b border-slate-200 bg-slate-100/90 py-5">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-md">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") scrollToDirectory();
                  }}
                  placeholder={
                    lang === "bn"
                      ? "জেলা, দর্শনীয় স্থান, হোটেল বা খাবার খুঁজুন..."
                      : "Search district, spot, hotel, or local food..."
                  }
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-emerald-600 focus:outline-none"
                />
                {q && (
                  <button
                    onClick={() => setQ("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-semibold text-slate-500">
                  {lang === "bn" ? "জনপ্রিয়:" : "Trending:"}
                </span>
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setQ(term);
                      scrollToDirectory();
                    }}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section ref={categoryRef} className="border-b border-slate-200 bg-white py-14">
            <div className="mx-auto max-w-7xl px-4">
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
                  {lang === "bn" ? "মোট ১০টি ক্যাটাগরি" : "10 Adventure Categories"}
                </span>
                <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Explore by Category
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Find your perfect kind of adventure
                </p>
              </div>

              <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {ADVENTURE_CATEGORIES.map((cat) => {
                  const isSelected = adventureFilter === cat.id;
                  const count = categoryCounts[cat.id] || 0;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setAdventureFilter(isSelected ? null : cat.id);
                        setDivFilter("ALL");
                        scrollToDirectory();
                      }}
                      className={`group relative h-56 overflow-hidden rounded-3xl bg-gradient-to-br ${cat.gradient} text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                        isSelected ? "ring-4 ring-emerald-500 ring-offset-2" : ""
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.title_en}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          const img = e.currentTarget as HTMLImageElement;
                          if (img.dataset.fallbackApplied) {
                            img.style.display = "none";
                            return;
                          }
                          img.dataset.fallbackApplied = "1";
                          img.src = cat.localFallback;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/15" />

                      <div className="relative flex items-center justify-between p-4">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-lg backdrop-blur-md">
                          {cat.icon}
                        </span>
                        <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 backdrop-blur-md">
                          {lang === "bn" ? `${count}টি স্পট` : `${count} Spots`}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                        <h3 className="text-base font-extrabold leading-snug tracking-tight transition-colors group-hover:text-emerald-300">
                          {cat.title_en}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-medium text-emerald-200/90">
                          {cat.title_bn}
                        </p>
                        <p className="mt-1 line-clamp-1 text-[11px] text-slate-300/85">
                          {lang === "bn" ? cat.subtitle_bn : cat.subtitle_en}
                        </p>
                        <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                          <span>
                            {isSelected
                              ? lang === "bn"
                                ? "✓ ফিল্টার চালু আছে"
                                : "✓ Active Filter"
                              : lang === "bn"
                              ? "গন্তব্য দেখুন →"
                              : "Explore →"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="seasonal-picks" className="border-b border-slate-200 bg-slate-50 py-12">
            <div className="mx-auto max-w-7xl px-4">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {SEASONAL_PICKS.map((pick, idx) => (
                  <div
                    key={idx}
                    className={`group relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br ${pick.gradient} p-6 text-white shadow-md transition hover:shadow-xl`}
                  >
                    <img
                      src={pick.image}
                      alt={lang === "bn" ? pick.title_bn : pick.title_en}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        if (img.dataset.fallbackApplied) {
                          img.style.display = "none";
                          return;
                        }
                        img.dataset.fallbackApplied = "1";
                        img.src = pick.localFallback;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/25" />

                    <div className="relative z-10">
                      <span className="inline-block rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold text-emerald-200 backdrop-blur-md">
                        {lang === "bn" ? pick.badge_bn : pick.badge_en}
                      </span>
                      <h3 className="mt-3 text-xl font-extrabold text-white">
                        {lang === "bn" ? pick.title_bn : pick.title_en}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                        {lang === "bn" ? pick.desc_bn : pick.desc_en}
                      </p>
                      <button
                        onClick={() => {
                          setQ(pick.query);
                          setDivFilter("ALL");
                          setAdventureFilter(null);
                          scrollToDirectory();
                        }}
                        className={`mt-4 rounded-xl px-4 py-2 text-xs font-bold transition ${pick.btn}`}
                      >
                        {lang === "bn" ? "সংশ্লিষ্ট গন্তব্য দেখুন →" : "Browse Matching Places →"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section ref={directoryRef} className="mx-auto max-w-7xl px-4 py-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {lang === "bn" ? "৮ বিভাগ ও ৬৪ জেলা ডিরেক্টরি" : "Divisions & 64 Districts"}
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                    {activeAdventure
                      ? `${activeAdventure.title_en} (${activeAdventure.title_bn})`
                      : lang === "bn"
                      ? "বিভাগ ও জেলা নির্বাচন করুন"
                      : "Explore Bangladesh by Division"}
                  </h2>
                </div>

                <div className="relative w-full md:max-w-md">
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "জেলা, স্পট, হোটেল বা খাবার খুঁজুন..."
                        : "Search district, spot, hotel, food..."
                    }
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                  {q && (
                    <button
                      onClick={() => setQ("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-700"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {activeAdventure && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{activeAdventure.icon}</span>
                    <div>
                      <span className="font-bold">{activeAdventure.title_en}</span> —{" "}
                      <span>
                        {lang === "bn"
                          ? `এই ক্যাটাগরির স্পট রয়েছে এমন ${filteredDistricts.length}টি জেলা দেখানো হচ্ছে`
                          : `Showing ${filteredDistricts.length} districts matching this category`}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setAdventureFilter(null)}
                    className="rounded-xl bg-emerald-700 px-3 py-1.5 font-semibold text-white hover:bg-emerald-800"
                  >
                    {lang === "bn" ? "সব ক্যাটাগরি দেখান ✕" : "Clear Category ✕"}
                  </button>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  onClick={() => setDivFilter("ALL")}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    divFilter === "ALL"
                      ? "bg-emerald-700 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {lang === "bn" ? `সকল বিভাগ (${ALL_DISTRICTS.length})` : `All (${ALL_DISTRICTS.length})`}
                </button>
                {divisions.map((v) => (
                  <button
                    key={v.bn}
                    onClick={() => setDivFilter(v.bn)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      divFilter === v.bn
                        ? "bg-emerald-700 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {lang === "bn" ? v.bn.replace(" বিভাগ", "") : v.en.replace(" Division", "")} ({v.count})
                  </button>
                ))}
              </div>

              {selectedDivMeta && (
                <div
                  className={`mt-5 rounded-2xl bg-gradient-to-r ${selectedDivMeta.gradient} p-4 text-white sm:flex sm:items-center sm:justify-between`}
                >
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
                      {lang === "bn" ? "নির্বাচিত বিভাগ" : "Selected Division"}
                    </div>
                    <h3 className="text-lg font-extrabold">{divFilter}</h3>
                    <p className="mt-0.5 text-xs text-white/90">
                      {lang === "bn" ? selectedDivMeta.desc_bn : selectedDivMeta.desc_en}
                    </p>
                  </div>
                  <div className="mt-3 text-xs font-bold sm:mt-0">
                    {filteredDistricts.length} {lang === "bn" ? "টি জেলা" : "Districts"}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {lang === "bn"
                      ? `দেখানো হচ্ছে ${filteredDistricts.length}টি জেলা`
                      : `Showing ${filteredDistricts.length} districts`}
                  </span>
                  {(q || divFilter !== "ALL" || adventureFilter) && (
                    <button
                      onClick={() => {
                        setQ("");
                        setDivFilter("ALL");
                        setAdventureFilter(null);
                      }}
                      className="font-semibold text-emerald-700 hover:underline"
                    >
                      {lang === "bn" ? "সব ফিল্টার মুছুন" : "Reset all filters"}
                    </button>
                  )}
                </div>

                {filteredDistricts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      {lang === "bn" ? "কোনো জেলা খুঁজে পাওয়া যায়নি" : "No districts matched your search"}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {filteredDistricts.map((d) => {
                      const theme = DIVISION_INFO[d.division_bn] || DEFAULT_DIV;
                      return (
                        <button
                          key={d.district_id}
                          onClick={() => openDistrict(d.district_id)}
                          className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                        >
                          <div>
                            <div className={`bg-gradient-to-r ${theme.gradient} px-4 py-3 text-white`}>
                              <div className="flex items-center justify-between text-[11px] text-white/85">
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

                          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs">
                            <span className="text-slate-500">
                              {lang === "bn"
                                ? `ঢাকা: ${d.distance_from_dhaka_km} কি.মি.`
                                : `${d.distance_from_dhaka_km} km from Dhaka`}
                            </span>
                            <span className={`font-bold ${theme.accent} group-hover:underline`}>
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
              </div>
            </div>
          </section>

          <section id="travel-faq" className="mx-auto max-w-4xl px-4 py-10">
            <div className="text-center">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {lang === "bn" ? "ভ্রমণ সম্পর্কিত সাধারণ প্রশ্নোত্তর" : "Bangladesh Tourism & Travel FAQs"}
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {lang === "bn"
                  ? "ভ্রমণ পরিকল্পনার আগে প্রয়োজনীয় কিছু সাধারণ তথ্য"
                  : "Everything you need to plan your trip across Bangladesh"}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {FAQS.map((item, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-slate-900 hover:bg-slate-50"
                  >
                    <span>{lang === "bn" ? item.q_bn : item.q_en}</span>
                    <span className="ml-3 text-emerald-700">{openFaq === i ? "−" : "+"}</span>
                  </button>
                  {openFaq === i && (
                    <div className="border-t border-slate-100 px-5 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {lang === "bn" ? item.a_bn : item.a_en}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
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
              ← {lang === "bn" ? "কভার পেজে ফিরে যান" : "Back to Home"}
            </button>

            <button
              onClick={() => setShowImages(!showImages)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                showImages
                  ? "border-emerald-700 bg-emerald-700 text-white"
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

          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className={`bg-gradient-to-r ${activeDivMeta.gradient} p-6 text-white`}>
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
                  <p className="mt-2 text-xs font-semibold text-emerald-800">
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
                    catFilter === "ALL" ? "bg-emerald-700 text-white" : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {lang === "bn" ? "সবগুলো" : "All"}
                </button>
                {districtCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCatFilter(c)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      catFilter === c ? "bg-emerald-700 text-white" : "bg-white border border-slate-200 text-slate-700"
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
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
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
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800">{s.spot_id}</span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
                      {lang === "bn" ? s.category : s.category_en || s.category}
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-lg font-bold text-slate-900">
                    {lang === "bn" ? s.name_bn : s.name_en}
                  </h4>
                  {lang === "bn" && <p className="text-xs text-slate-500">{s.name_en}</p>}

                  <p className="mt-2 text-xs font-medium text-emerald-800">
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
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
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
                    <span className="font-semibold text-emerald-800">{h.price_range}</span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-slate-900">{h.name}</h4>
                  <p className="mt-1 text-xs text-slate-600">{h.location}</p>
                  {h.phone && (
                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      <a href={`tel:${h.phone.replace(/\s+/g, "")}`} className="underline hover:text-emerald-700">
                        {h.phone}
                      </a>
                    </p>
                  )}
                </div>
                <a
                  href={h.map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex w-full items-center justify-center rounded-xl border border-emerald-700 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"
                >
                  {lang === "bn" ? "ম্যাপ লোকেশন" : "Map Location"}
                </a>
              </div>
            ))}
          </div>
        </main>
      )}

      <footer className="mt-12 border-t border-slate-200 bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-3">
          <div>
            <div className="text-lg font-extrabold text-white">TourBD64</div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {lang === "bn"
                ? "বাংলাদেশের ৮ বিভাগ ও ৬৪ জেলার দর্শনীয় স্থান, ইতিহাস, যাতায়াত ও হোটেলের নির্ভরযোগ্য ভ্রমণ তথ্যকোষ।"
                : "A curated travel directory covering tourist destinations, history, transit, and hotels across all 64 districts of Bangladesh."}
            </p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {lang === "bn" ? "জনপ্রিয় গন্তব্য" : "Popular Destinations"}
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-400">
              <li>
                <button onClick={() => openDistrict(13)} className="hover:text-emerald-400">
                  {lang === "bn" ? "কক্সবাজার" : "Cox's Bazar"}
                </button>
              </li>
              <li>
                <button onClick={() => openDistrict(35)} className="hover:text-emerald-400">
                  {lang === "bn" ? "সুন্দরবন (খুলনা)" : "Sundarbans (Khulna)"}
                </button>
              </li>
              <li>
                <button onClick={() => openDistrict(12)} className="hover:text-emerald-400">
                  {lang === "bn" ? "বান্দরবান" : "Bandarban"}
                </button>
              </li>
              <li>
                <button onClick={() => openDistrict(1)} className="hover:text-emerald-400">
                  {lang === "bn" ? "ঢাকা" : "Dhaka"}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              {lang === "bn" ? "৮ বিভাগ" : "Divisions"}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
              {divisions.map((v) => (
                <button
                  key={v.bn}
                  onClick={() => {
                    setSelectedDistrictId(null);
                    setDivFilter(v.bn);
                    scrollToDirectory();
                  }}
                  className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-300 hover:bg-emerald-700 hover:text-white"
                >
                  {lang === "bn" ? v.bn.replace(" বিভাগ", "") : v.en.replace(" Division", "")}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 py-4 text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} TourBD64 •{" "}
          {lang === "bn" ? "সুন্দর বাংলাদেশ ভ্রমণ গাইড" : "Beautiful Bangladesh Travel Guide"}
        </div>
      </footer>
    </div>
  );
}






