"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrustBadgeBar from "@/components/TrustBadgeBar";
import JobCard from "@/components/JobCard";
import FilterSidebar from "@/components/FilterSidebar";
import TelegramLiveFeed from "@/components/TelegramLiveFeed";
import Footer from "@/components/Footer";
import { getAllJobs, filterJobs, getJobStatistics } from "@/lib/jobs";
import { JobPosting } from "@/types/job";
import { 
  Briefcase, 
  Clock, 
  Calendar, 
  FileCheck2, 
  Award, 
  Flame, 
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const allJobs = useMemo(() => getAllJobs(), []);
  const stats = useMemo(() => getJobStatistics(), []);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedQualification, setSelectedQualification] = useState("All");
  const [selectedState, setSelectedState] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [activeTab, setActiveTab] = useState<"ALL" | "CENTRAL" | "RAILWAYS" | "BANKING" | "DEFENCE" | "STATE" | "DEADLINES">("ALL");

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
      .filter((j) => j.last_date && (j.last_date.includes("1 ") || j.last_date.includes("5 ") || j.last_date.includes("11 ") || j.last_date.includes("15 ") || j.last_date.includes("16 ")))
      .slice(0, 4);
  }, [allJobs]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Hero with Search and Highlights */}
      <HeroBanner
        onSearch={setSearchQuery}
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
            { id: "STATE", label: "State PSCs (MP/UP)", count: allJobs.filter((j) => j.category === "State Govt / PSC").length },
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
            {/* Active Query Status */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-500 font-medium">
                Showing <strong className="text-slate-900">{filteredJobs.length}</strong> verified government vacancies
                {searchQuery && ` matching "${searchQuery}"`}
              </span>

              {(selectedCategory !== "All" || selectedQualification !== "All" || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-orange-600 hover:text-orange-700 font-medium cursor-pointer"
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
                  Try clearing some filters or searching with a different keyword like &quot;Graduate&quot;, &quot;Railways&quot;, or &quot;SSC&quot;.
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
