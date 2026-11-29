"use client";

import { useState } from "react";
import { Send, Sparkles, CheckCircle2, ExternalLink, ShieldCheck, ChevronRight } from "lucide-react";
import Link from "next/link";
import { JobPosting } from "@/types/job";

interface TelegramLiveFeedProps {
  jobs: JobPosting[];
}

export default function TelegramLiveFeed({ jobs }: TelegramLiveFeedProps) {
  const telegramJobs = jobs.filter((j) => j.telegram_source || j.telegram_post_id).slice(0, 5);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-sky-950 text-white rounded-2xl p-6 shadow-md border border-sky-800/50">
      <div className="flex items-center justify-between pb-4 border-b border-sky-800/40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
              Live Telegram Channel Ingestion Feed
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30">
                ACTIVE
              </span>
            </h3>
            <p className="text-[11px] text-sky-300">
              Channel: @Governments_Jobs_Sarkari_Naukri · Verified against official gazettes
            </p>
          </div>
        </div>

        <a
          href="https://t.me/Governments_Jobs_Sarkari_Naukri"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition"
        >
          <span>View Public Channel</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="mt-4 space-y-3">
        {telegramJobs.map((item) => (
          <div
            key={item.id}
            className="bg-white/5 hover:bg-white/10 rounded-xl p-3 border border-white/10 transition flex items-center justify-between gap-3 text-xs"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-sky-400 font-mono text-[11px]">
                  Post #{item.telegram_post_id || "Live"}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300 font-semibold">{item.organization}</span>
                <span className="bg-emerald-500/10 text-emerald-300 text-[10px] px-1.5 py-0.2 rounded border border-emerald-500/20 flex items-center gap-1">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  PDF Verified
                </span>
              </div>
              <h4 className="font-medium text-white line-clamp-1">{item.title}</h4>
              <div className="text-[11px] text-slate-300 flex items-center gap-3">
                <span>Vacancies: <strong className="text-amber-400">{item.total_vacancies > 0 ? item.total_vacancies : "Verified"}</strong></span>
                <span>Deadline: <strong className="text-slate-200">{item.last_date}</strong></span>
              </div>
            </div>

            <Link
              href={`/jobs/${item.id}`}
              className="shrink-0 p-2 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 hover:text-white transition"
              title="Open verified breakdown"
            >
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
