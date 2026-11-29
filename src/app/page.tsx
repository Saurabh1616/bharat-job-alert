"use client";

import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrustBadgeBar from "@/components/TrustBadgeBar";
import JobCard from "@/components/JobCard";
import FilterSidebar from "@/components/FilterSidebar";
import TelegramLiveFeed from "@/components/TelegramLiveFeed";
import Footer from "@/components/Footer";
import { getAllJobs, filterJobs } from "@/lib/jobs";
import { JobPosting } from "@/types/job";
import { 
  Briefcase, 
  Clock, 
  Calendar, 
  FileCheck2, 
  Award, 
  Flame, 
  Sparkles,
  ArrowRight,
  Search,
  X,
  RotateCcw
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [allJobs, setAllJobs] = useState<JobPosting[]>(() => getAllJobs());
  const [isLiveSyncing, setIsLiveSyncing] = useState(false);
  const [liveUpdateTime, setLiveUpdateTime] = useState<string | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedQualification, setSelectedQualification] = useState("All");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [activeTab, setActiveTab] = useState<"ALL" | "CENTRAL" | "RAILWAYS" | "BANKING" | "DEFENCE" | "STATE" | "DEADLINES">("ALL");

  // Dynamic Statistics
  const stats = useMemo(() => {
    const totalVacancies = allJobs.reduce((sum, j) => sum + (j.total_vacancies || 0), 0);
    const verifiedCount = allJobs.filter((j) => j.verification_status === "OFFICIALLY_VERIFIED").length;
    const centralCount = allJobs.filter((j) => j.category === "Central Govt").length;
    const railwayCount = allJobs.filter((j) => j.category === "Railways").length;
    const bankCount = allJobs.filter((j) => j.category === "Banking").length;
    const defenceCount = allJobs.filter((j) => j.category === "Defence").length;

    return {
      totalJobs: allJobs.length,
      totalVacancies,
      verifiedCount,
      centralCount,
      railwayCount,
      bankCount,
      defenceCount,
    };
  }, [allJobs]);

  // Fetch real-time Telegram updates on mount and on sync event
  const fetchLiveUpdates = async () => {
    try {
      setIsLiveSyncing(true);
      const res = await fetch("/api/jobs");
      if (res.ok) {
        const data = await res.json();
        if (data.jobs && Array.isArray(data.jobs) && data.jobs.length > 0) {
          setAllJobs(data.jobs);
          const now = new Date();
          setLiveUpdateTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        }
      }
    } catch (e) {
      console.warn("[Client] Live jobs fetch error:", e);
    } finally {
      setIsLiveSyncing(false);
    }
  };

  useEffect(() => {
    fetchLiveUpdates();
    const handleSync = () => {
      fetchLiveUpdates();
    };
    window.addEventListener("bharat-sync-complete", handleSync);
    return () => window.removeEventListener("bharat-sync-complete", handleSync);
  }, []);

  // Synchronize Tab with Category
  const handleTabClick = (tab: "ALL" | "CENTRAL" | "RAILWAYS" | "BANKING" | "DEFENCE" | "STATE" | "DEADLINES") => {
    setActiveTab(tab);
    if (tab === "ALL") {
      setSelectedCategory("All");
      setSelectedStatus("All");
    } else if (tab === "CENTRAL") {
      setSelectedCategory("Central Govt");
      setSelectedStatus("All");
    } else if (tab === "RAILWAYS") {
      setSelectedCategory("Railways");
      setSelectedStatus("All");
    } else if (tab === "BANKING") {
      setSelectedCategory("Banking");
      setSelectedStatus("All");
    } else if (tab === "DEFENCE") {
      setSelectedCategory("Defence");
      setSelectedStatus("All");
    } else if (tab === "STATE") {
      setSelectedCategory("State Govt / PSC");
      setSelectedStatus("All");
    } else if (tab === "DEADLINES") {
      setSelectedCategory("All");
      setSelectedStatus("CLOSING_SOON");
    }
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    // If user searches while in a category that has 0 matches, reset to All
    if (q.trim() && selectedCategory !== "All") {
      const qLower = q.toLowerCase();
      const inCurrentCat = allJobs.some(
        (j) => j.category === selectedCategory && (j.title.toLowerCase().includes(qLower) || j.organization.toLowerCase().includes(qLower))
      );
      if (!inCurrentCat) {
        setSelectedCategory("All");
        setActiveTab("ALL");
      }
    }
  };

  const filteredJobs = useMemo(() => {
    return filterJobs(allJobs, {
      searchQuery,
      category: selectedCategory,
      qualification: selectedQualification,
      state: selectedState,
      status: selectedStatus,
    });
  }, [allJobs, searchQuery, selectedCategory, selectedQualification, selectedState, selectedStatus]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedQualification("All");
    setSelectedState("All");
    setSelectedStatus("All");
    setActiveTab("ALL");
  };

  // Urgent deadlines slice (Jobs closing soon)
  const urgentJobs = useMemo(() => {
    return allJobs
      .filter((j) => j.last_date && (
        j.last_date.includes("1 ") ||
        j.last_date.includes("4 ") ||
        j.last_date.includes("5 ") ||
        j.last_date.includes("8 ") ||
        j.last_date.includes("11 ") ||
        j.last_date.includes("16 ")
      ))
      .slice(0, 4);
  }, [allJobs]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Hero with Search and Highlights */}
      <HeroBanner
        onSearch={handleSearchChange}
        onSelectQualification={setSelectedQualification}
        onSelectCategory={setSelectedCategory}
        activeQualification={selectedQualification}
        activeCategory={selectedCategory}
        stats={stats}
      />

      {/* Trust & Verification Guarantee */}
      <TrustBadgeBar />

      {/* Main Portal Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        {/* Urgent Deadlines Alert Ticker */}
        {urgentJobs.length > 0 && (
          <div id="deadlines" className="mb-10 bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 border border-rose-200/80 rounded-2xl p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-rose-600 text-white font-bold">
                  <Flame className="w-4 h-4 animate-pulse" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Application Deadlines Approaching Soon
                  </h3>
                  <p className="text-xs text-slate-600">
                    Apply before registrations close on official portals
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleTabClick("DEADLINES")}
                className="text-xs font-semibold text-rose-700 hover:text-rose-800 flex items-center gap-1 cursor-pointer"
              >
                <span>View All Deadlines</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {urgentJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.id}`}
                  className="bg-white p-3.5 rounded-xl border border-rose-100 hover:border-rose-300 transition-shadow shadow-2xs hover:shadow-xs group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="font-semibold text-rose-600">{job.org_code}</span>
                      <span className="bg-rose-100 text-rose-800 text-[10px] font-bold px-1.5 py-0.2 rounded">
                        Closing Soon
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-rose-600 transition line-clamp-2">
                      {job.short_title}
                    </h4>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-medium">Last Date:</span>
                    <strong className="text-rose-700 font-bold">{job.last_date}</strong>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Live Telegram Feed Component */}
        <div className="mb-10">
          <TelegramLiveFeed jobs={allJobs} />
        </div>

        {/* Section Tabs: Central, Railways, Banking, Defence, State */}
        <div id="all-jobs" className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none border-b border-slate-200">
          {[
            { id: "ALL", label: "All Active Jobs", count: allJobs.length },
            { id: "CENTRAL", label: "Central Govt", count: stats.centralCount },
            { id: "RAILWAYS", label: "Railways (RRB)", count: stats.railwayCount },
            { id: "BANKING", label: "Banking (IBPS/SBI)", count: stats.bankCount },
            { id: "DEFENCE", label: "Defence & Forces", count: stats.defenceCount },
            { id: "STATE", label: "State PSCs", count: allJobs.filter((j) => j.category === "State Govt / PSC").length },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "bg-orange-600 text-white shadow-sm shadow-orange-500/20"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Layout: Filter Sidebar + Jobs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 sticky top-24">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={(c) => {
                setSelectedCategory(c);
                setActiveTab("ALL");
              }}
              selectedQualification={selectedQualification}
              onSelectQualification={setSelectedQualification}
              selectedState={selectedState}
              onSelectState={setSelectedState}
              selectedStatus={selectedStatus}
              onSelectStatus={setSelectedStatus}
              onReset={handleResetFilters}
              totalFilteredCount={filteredJobs.length}
            />
          </div>

          {/* Job Listings Grid */}
          <div className="lg:col-span-3">
            {/* Realtime In-Grid Search & Live Sync Status Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Filter jobs instantly by post, organization, or keyword..."
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none bg-slate-50/60 rounded-xl border border-slate-200 focus:border-orange-500 transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Live sync badge */}
              <div className="flex items-center gap-2 shrink-0 justify-between sm:justify-end">
                {isLiveSyncing ? (
                  <span className="text-[11px] text-orange-600 font-semibold flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 rounded-xl border border-orange-200 animate-pulse">
                    <Sparkles className="w-3.5 h-3.5" />
                    Checking Telegram...
                  </span>
                ) : liveUpdateTime ? (
                  <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 rounded-xl border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Live Telegram Synced ({liveUpdateTime})
                  </span>
                ) : null}

                <button
                  onClick={fetchLiveUpdates}
                  disabled={isLiveSyncing}
                  className="text-[11px] font-semibold text-slate-600 hover:text-orange-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                  title="Check for new channel messages"
                >
                  <RotateCcw className={`w-3.5 h-3.5 ${isLiveSyncing ? "animate-spin" : ""}`} />
                </button>
              </div>
            </div>

            {/* Active Query Status */}
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs text-slate-500 font-medium">
                Showing <strong className="text-slate-900">{filteredJobs.length}</strong> verified vacancies
                {searchQuery && (
                  <span>
                    {" "}for &ldquo;<strong className="text-orange-600">{searchQuery}</strong>&rdquo;
                  </span>
                )}
              </span>

              {(selectedCategory !== "All" || selectedQualification !== "All" || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-orange-600 hover:text-orange-700 font-semibold cursor-pointer"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Jobs Cards */}
            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">No recruitment notices match your criteria</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-5">
                  Try clearing some filters or searching with a different keyword like &quot;RRB&quot;, &quot;Graduate&quot;, or &quot;SSC&quot;.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-orange-600 text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer hover:bg-orange-700"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
