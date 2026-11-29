"use client";

import { useState } from "react";
import { Search, Sparkles, Building2, CheckCircle2, ShieldCheck, TrendingUp, Layers, GraduationCap, X } from "lucide-react";

interface HeroBannerProps {
  onSearch: (q: string) => void;
  onSelectQualification: (qual: string) => void;
  onSelectCategory: (cat: string) => void;
  activeQualification: string;
  activeCategory: string;
  stats: {
    totalJobs: number;
    totalVacancies: number;
    verifiedCount: number;
  };
}

export default function HeroBanner({
  onSearch,
  onSelectQualification,
  onSelectCategory,
  activeQualification,
  activeCategory,
  stats,
}: HeroBannerProps) {
  const [searchInput, setSearchInput] = useState("");

  const scrollToJobs = () => {
    setTimeout(() => {
      const el = document.getElementById("all-jobs");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    scrollToJobs();
  };

  const handleClear = () => {
    setSearchInput("");
    onSearch("");
  };

  const quickQuals = [
    "All",
    "10th Pass",
    "12th Pass",
    "Graduate",
    "B.E./B.Tech",
    "Diploma",
    "ITI",
  ];

  const quickCategories = [
    { label: "All Sectors", value: "All" },
    { label: "Central Govt", value: "Central Govt" },
    { label: "Railways (RRB)", value: "Railways" },
    { label: "Banking & Finance", value: "Banking" },
    { label: "Defence & Police", value: "Defence" },
    { label: "State Govt & PSC", value: "State Govt / PSC" },
    { label: "Research & PSU", value: "PSU / Research" },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-slate-50/50 pt-10 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-gradient-to-r from-orange-200/20 via-emerald-200/20 to-sky-200/20 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center">
        {/* Top Pills */}
        <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-orange-200/70 shadow-xs text-xs font-semibold text-slate-800 mb-5">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          <span className="text-orange-700">Official Sarkari Bharti 2026</span>
          <span className="text-slate-300">|</span>
          <span className="text-emerald-700 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Against Official Notifications
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
          Discover Every Relevant <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent">
            Government Job in India
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Clean, verified vacancy information with original notification PDFs and direct official recruitment links. Zero clickbait, zero fake alerts.
        </p>

        {/* Search Bar Form */}
        <form onSubmit={handleSearchSubmit} className="mt-7 max-w-2xl mx-auto">
          <div className="relative flex items-center bg-white rounded-2xl border-2 border-slate-200 focus-within:border-orange-500 shadow-md shadow-slate-200/50 p-1.5 transition-all">
            <div className="pl-3.5 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                onSearch(e.target.value);
              }}
              placeholder="Search by Post, Commission (UPSC, SSC, RRB), State, or Degree..."
              className="w-full px-3 py-2 text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none bg-transparent"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 text-slate-400 hover:text-slate-600 mr-2 cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs transition shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <span>Search Jobs</span>
            </button>
          </div>
        </form>

        {/* Qualification Quick Filters */}
        <div className="mt-5 flex items-center justify-center gap-1.5 flex-wrap text-xs">
          <span className="text-slate-500 font-medium mr-1 flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5" />
            By Qualification:
          </span>
          {quickQuals.map((q) => {
            const isActive = activeQualification === q;
            return (
              <button
                key={q}
                onClick={() => {
                  onSelectQualification(q);
                  scrollToJobs();
                }}
                className={`px-3 py-1 rounded-full font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {q}
              </button>
            );
          })}
        </div>

        {/* Key Statistics Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="bg-white/80 p-3 rounded-xl border border-slate-200/70 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Total Active Vacancies</span>
              <span className="text-lg font-extrabold text-slate-900">
                {stats.totalVacancies.toLocaleString()}+
              </span>
            </div>
          </div>

          <div className="bg-white/80 p-3 rounded-xl border border-slate-200/70 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Officially Verified</span>
              <span className="text-lg font-extrabold text-emerald-700">
                {stats.verifiedCount} Active
              </span>
            </div>
          </div>

          <div className="bg-white/80 p-3 rounded-xl border border-slate-200/70 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Boards & Ministries</span>
              <span className="text-lg font-extrabold text-slate-900">
                All 28 States & Centre
              </span>
            </div>
          </div>

          <div className="bg-white/80 p-3 rounded-xl border border-slate-200/70 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Direct Apply Links</span>
              <span className="text-lg font-extrabold text-slate-900">
                100% Official (.gov.in)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
