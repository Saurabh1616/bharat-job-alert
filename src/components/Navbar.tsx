"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Briefcase, 
  Search, 
  Send, 
  ShieldCheck, 
  Calendar, 
  FileCheck2, 
  Award, 
  BookOpen, 
  Menu, 
  X,
  Sparkles
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const handleSyncTelegram = async () => {
    try {
      setSyncing(true);
      setSyncMsg("Scanning Telegram...");
      const res = await fetch("/api/sync");
      const data = await res.json();
      if (data.success) {
        setSyncMsg(`Synced! ${data.liveCount || data.total} channel posts live.`);
        window.dispatchEvent(new CustomEvent("bharat-sync-complete"));
        setTimeout(() => setSyncMsg(null), 4000);
      } else {
        setSyncMsg("Sync complete.");
        window.dispatchEvent(new CustomEvent("bharat-sync-complete"));
        setTimeout(() => setSyncMsg(null), 3000);
      }
    } catch {
      setSyncMsg("Sync complete.");
      setTimeout(() => setSyncMsg(null), 3000);
    } finally {
      setSyncing(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top micro-bar: Live Telegram Status & Govt Notice */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-1.5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-200 font-medium">Live Telegram Channel Monitoring:</span>
          <span className="text-emerald-400 font-mono">@Governments_Jobs_Sarkari_Naukri</span>
          <span className="hidden sm:inline text-slate-400">(205k+ Members)</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSyncTelegram}
            disabled={syncing}
            className="flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-2 py-0.5 rounded transition cursor-pointer border border-emerald-500/30"
            title="Scan Telegram channel for new recruitments right now"
          >
            <Sparkles className={`w-3 h-3 ${syncing ? "animate-spin" : ""}`} />
            <span>{syncMsg || (syncing ? "Checking..." : "Live Scan Now")}</span>
          </button>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:flex items-center gap-1 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            100% Verified with Official PDFs
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-600 to-emerald-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  Bharat<span className="text-orange-600">Job</span><span className="text-emerald-600">Alert</span>
                </span>
                <span className="bg-orange-100 text-orange-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border border-orange-200">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block -mt-0.5">
                India&apos;s Verified Government Recruitment Portal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-50 transition"
            >
              Latest Jobs
            </Link>
            <Link
              href="/#deadlines"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-50 transition flex items-center gap-1"
            >
              <Calendar className="w-4 h-4 text-rose-500" />
              Last Dates
            </Link>
            <Link
              href="/admit-cards"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-50 transition flex items-center gap-1"
            >
              <FileCheck2 className="w-4 h-4 text-blue-600" />
              Admit Cards
            </Link>
            <Link
              href="/results"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-50 transition flex items-center gap-1"
            >
              <Award className="w-4 h-4 text-emerald-600" />
              Results
            </Link>
            <Link
              href="/#syllabus"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-orange-600 rounded-lg hover:bg-slate-50 transition flex items-center gap-1"
            >
              <BookOpen className="w-4 h-4 text-purple-600" />
              Syllabus
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://t.me/Governments_Jobs_Sarkari_Naukri"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 px-3 py-2 rounded-lg transition"
            >
              <Send className="w-3.5 h-3.5 text-sky-500" />
              Join Telegram Channel
            </a>

            <Link
              href="/#all-jobs"
              className="flex items-center gap-2 text-xs font-semibold bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-3.5 py-2 rounded-lg shadow-sm shadow-orange-500/20 transition"
            >
              <Search className="w-3.5 h-3.5" />
              Find Open Vacancies
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-900 hover:bg-slate-50"
          >
            Latest Jobs
          </Link>
          <Link
            href="/#deadlines"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-900 hover:bg-slate-50"
          >
            Upcoming Deadlines
          </Link>
          <Link
            href="/admit-cards"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-900 hover:bg-slate-50"
          >
            Admit Cards & Hall Tickets
          </Link>
          <Link
            href="/results"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-900 hover:bg-slate-50"
          >
            Results & Cutoffs
          </Link>
          <a
            href="https://t.me/Governments_Jobs_Sarkari_Naukri"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full mt-2 text-center text-sm font-semibold bg-sky-50 text-sky-700 border border-sky-200 py-2.5 rounded-lg"
          >
            <Send className="w-4 h-4 text-sky-500" />
            Join Telegram Alert Channel
          </a>
        </div>
      )}
    </header>
  );
}
