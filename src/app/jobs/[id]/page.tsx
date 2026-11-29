import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllJobs } from "@/lib/jobs";
import { findJobById } from "@/lib/telegramLive";
import {
  ShieldCheck,
  Building2,
  Calendar,
  IndianRupee,
  Users,
  GraduationCap,
  MapPin,
  FileDown,
  ExternalLink,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Send,
  Bookmark,
  Share2,
  FileText
} from "lucide-react";

interface JobPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const jobs = getAllJobs();
  return jobs.map((j) => ({ id: j.id }));
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = await findJobById(id);

  if (!job) {
    notFound();
  }

  const isVerified = job.verification_status === "OFFICIALLY_VERIFIED";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-orange-600 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to All Vacancies
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{job.category}</span>
            <span>/</span>
            <span className="text-slate-900 font-medium truncate max-w-xs">{job.short_title}</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Top Header Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Officially Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    Verification In Progress
                  </span>
                )}

                <span className="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {job.category}
                </span>

                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {job.all_india ? "All India Candidates Eligible" : `State: ${job.state}`}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 font-semibold">
                <Building2 className="w-4 h-4 text-slate-400" />
                <span>{job.organization}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {job.title}
              </h1>

              {job.telegram_source && (
                <div className="inline-flex items-center gap-2 text-xs text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200">
                  <Send className="w-3.5 h-3.5 text-sky-500" />
                  <span>
                    Detected via Telegram Alert <strong>#{job.telegram_post_id || "Live"}</strong> & cross-referenced with official notification.
                  </span>
                </div>
              )}
            </div>

            {/* Direct Official Apply CTA box */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:w-72 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="text-xs text-slate-500">
                <span className="block font-medium">Application Mode</span>
                <span className="font-bold text-slate-900 text-sm">{job.application_mode}</span>
              </div>

              {job.official_apply_url ? (
                <a
                  href={job.official_apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-sm font-bold bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white py-3 px-4 rounded-xl shadow-xs transition"
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <button
                  disabled
                  className="flex items-center justify-center gap-2 text-xs font-semibold bg-slate-200 text-slate-500 py-3 px-4 rounded-xl"
                >
                  Refer Notification Below
                </button>
              )}

              {job.official_notification_pdf && (
                <a
                  href={job.official_notification_pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 py-2.5 px-4 rounded-xl transition"
                >
                  <FileDown className="w-4 h-4 text-rose-600" />
                  <span>Official Notification PDF</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <Users className="w-4 h-4 text-blue-600" />
                <span>Total Vacancies</span>
              </div>
              <span className="text-xl font-extrabold text-slate-900">
                {job.total_vacancies > 0 ? job.total_vacancies.toLocaleString() : "Check Notice"}
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <IndianRupee className="w-4 h-4 text-emerald-600" />
                <span>Salary / Pay Scale</span>
              </div>
              <span className="text-sm font-bold text-slate-900 block truncate">
                {job.salary_range}
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <Calendar className="w-4 h-4 text-orange-600" />
                <span>Last Date to Apply</span>
              </div>
              <span className="text-sm font-bold text-rose-700 block">
                {job.last_date}
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                <MapPin className="w-4 h-4 text-purple-600" />
                <span>Job Location</span>
              </div>
              <span className="text-sm font-bold text-slate-900 block truncate">
                {job.all_india ? "All India Posting" : job.state}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Section (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility & Education */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 mb-4">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Eligibility & Educational Qualification
                </h2>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex flex-wrap gap-2 mb-2">
                  {job.qualification_category.map((q, idx) => (
                    <span
                      key={idx}
                      className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-md"
                    >
                      {q} Required
                    </span>
                  ))}
                </div>

                <div className="bg-purple-50/60 p-4 rounded-xl border border-purple-100 text-slate-800 leading-relaxed font-medium">
                  {job.qualification_details}
                </div>

                <div className="pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Age Limit & Relaxations
                  </h3>
                  <p className="text-slate-800 font-semibold">{job.age_limit}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    *SC/ST candidates get up to 5 years relaxation; OBC gets 3 years; PwD gets 10 years as per Government of India rules.
                  </p>
                </div>
              </div>
            </section>

            {/* Selection Process */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Selection Process & Stages
                </h2>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-sm text-slate-800 whitespace-pre-line leading-relaxed font-medium">
                {job.selection_process}
              </div>
            </section>

            {/* How to Apply Step by Step */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 mb-4">
                <FileText className="w-5 h-5 text-orange-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Step-by-Step Application Guide
                </h2>
              </div>

              <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100 text-sm text-slate-800 whitespace-pre-line leading-relaxed font-medium">
                {job.how_to_apply}
              </div>
            </section>

            {/* Official Important Links Table */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                Official Recruitment Links & Verification Data
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[11px]">
                    <tr>
                      <th className="p-3 rounded-l-lg">Resource</th>
                      <th className="p-3">Source Authenticity</th>
                      <th className="p-3 rounded-r-lg text-right">Direct Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">
                        Official Notification PDF
                      </td>
                      <td className="p-3">
                        <span className="text-emerald-700 font-medium">Original Gazette Copy</span>
                      </td>
                      <td className="p-3 text-right">
                        {job.official_notification_pdf ? (
                          <a
                            href={job.official_notification_pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-bold"
                          >
                            <span>Download PDF</span>
                            <FileDown className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-slate-400">Available on Board Site</span>
                        )}
                      </td>
                    </tr>

                    <tr>
                      <td className="p-3 font-semibold text-slate-900">
                        Online Application Portal
                      </td>
                      <td className="p-3">
                        <span className="text-blue-700 font-medium">Direct Recruitment Board</span>
                      </td>
                      <td className="p-3 text-right">
                        {job.official_apply_url ? (
                          <a
                            href={job.official_apply_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-bold"
                          >
                            <span>Apply Online</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="text-slate-400">Refer Notice</span>
                        )}
                      </td>
                    </tr>

                    <tr>
                      <td className="p-3 font-semibold text-slate-900">
                        Official Organization Website
                      </td>
                      <td className="p-3">
                        <span className="text-slate-600 font-mono text-[11px]">{job.official_website}</span>
                      </td>
                      <td className="p-3 text-right">
                        <a
                          href={job.official_website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-900 font-medium"
                        >
                          <span>Visit Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Sidebar Info (1 col) */}
          <div className="space-y-6">
            {/* Important Dates */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-600" />
                Important Dates
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Application Started</span>
                  <span className="font-bold text-slate-900">{job.start_date}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Last Date to Apply</span>
                  <span className="font-extrabold text-rose-700 text-sm">{job.last_date}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Examination / Interview</span>
                  <span className="font-semibold text-slate-800 text-right max-w-[140px] truncate">{job.exam_date}</span>
                </div>
              </div>
            </div>

            {/* Application Fees */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-emerald-600" />
                Application Fee Structure
              </h3>

              <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-100 text-xs font-semibold text-emerald-900">
                {job.application_fee}
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Pay fee online through UPI, Net Banking, Credit/Debit card or SBI Challan where applicable.
              </p>
            </div>

            {/* Telegram Channel Early Alert Widget */}
            <div className="bg-gradient-to-br from-sky-900 to-slate-900 text-white rounded-2xl p-5 shadow-xs border border-sky-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Send className="w-4 h-4 text-sky-400" />
                <h4 className="font-bold text-xs uppercase tracking-wider text-sky-300">
                  Early Telegram Alert
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Stay ahead of the competition. Receive instant vacancy notifications directly on Telegram before server traffic spikes.
              </p>
              <a
                href="https://t.me/Governments_Jobs_Sarkari_Naukri"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-1.5 text-xs font-bold bg-sky-500 hover:bg-sky-400 text-white py-2.5 px-3 rounded-xl transition"
              >
                <span>Join Official Alert Channel</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
